from __future__ import annotations

import argparse
import mimetypes
from datetime import datetime
from pathlib import Path


# ============================================================
# KONFIGURASI
# ============================================================

DEFAULT_EXCLUDED_DIRS = {
    ".git",
    ".hg",
    ".svn",
    ".idea",
    ".vscode",
    ".venv",
    "venv",
    "env",
    "__pycache__",
    "node_modules",
    "dist",
    "build",
    "target",
    ".next",
    ".nuxt",
    "coverage",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
}

DEFAULT_EXCLUDED_FILES = {
    ".DS_Store",
    "Thumbs.db",
}

# File yang umumnya bukan source code / tidak perlu dimasukkan.
DEFAULT_EXCLUDED_EXTENSIONS = {
    ".pyc",
    ".pyo",
    ".class",
    ".o",
    ".obj",
    ".dll",
    ".exe",
    ".so",
    ".dylib",
    ".bin",
    ".lock",
    ".map",
}

# Ekstensi yang dianggap sebagai source/text.
TEXT_EXTENSIONS = {
    ".py",
    ".pyw",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".mjs",
    ".cjs",
    ".java",
    ".kt",
    ".kts",
    ".go",
    ".rs",
    ".c",
    ".h",
    ".cpp",
    ".hpp",
    ".cc",
    ".hh",
    ".cs",
    ".php",
    ".rb",
    ".swift",
    ".dart",
    ".lua",
    ".r",
    ".sql",
    ".sh",
    ".bash",
    ".zsh",
    ".fish",
    ".ps1",
    ".bat",
    ".cmd",
    ".html",
    ".htm",
    ".css",
    ".scss",
    ".sass",
    ".less",
    ".vue",
    ".svelte",
    ".xml",
    ".xsl",
    ".yaml",
    ".yml",
    ".json",
    ".toml",
    ".ini",
    ".cfg",
    ".conf",
    ".env",
    ".md",
    ".txt",
    ".rst",
    ".graphql",
    ".gql",
}

LANGUAGE_MAP = {
    ".py": "python",
    ".pyw": "python",
    ".js": "javascript",
    ".jsx": "jsx",
    ".ts": "typescript",
    ".tsx": "tsx",
    ".mjs": "javascript",
    ".cjs": "javascript",
    ".java": "java",
    ".kt": "kotlin",
    ".kts": "kotlin",
    ".go": "go",
    ".rs": "rust",
    ".c": "c",
    ".h": "c",
    ".cpp": "cpp",
    ".hpp": "cpp",
    ".cc": "cpp",
    ".hh": "cpp",
    ".cs": "csharp",
    ".php": "php",
    ".rb": "ruby",
    ".swift": "swift",
    ".dart": "dart",
    ".lua": "lua",
    ".sql": "sql",
    ".sh": "bash",
    ".bash": "bash",
    ".zsh": "zsh",
    ".fish": "fish",
    ".ps1": "powershell",
    ".bat": "bat",
    ".cmd": "bat",
    ".html": "html",
    ".htm": "html",
    ".css": "css",
    ".scss": "scss",
    ".sass": "sass",
    ".less": "less",
    ".vue": "vue",
    ".svelte": "svelte",
    ".xml": "xml",
    ".yaml": "yaml",
    ".yml": "yaml",
    ".json": "json",
    ".toml": "toml",
    ".ini": "ini",
    ".cfg": "ini",
    ".conf": "text",
    ".env": "dotenv",
    ".md": "markdown",
    ".txt": "text",
    ".rst": "rst",
    ".graphql": "graphql",
    ".gql": "graphql",
}


# ============================================================
# UTILITAS
# ============================================================

def format_size(size: int) -> str:
    """Mengubah ukuran byte menjadi format yang mudah dibaca."""

    units = ["B", "KB", "MB", "GB"]

    value = float(size)

    for unit in units:
        if value < 1024:
            return f"{value:.2f} {unit}"

        value /= 1024

    return f"{value:.2f} TB"


def detect_language(file_path: Path) -> str:
    """Mendeteksi bahasa berdasarkan ekstensi file."""

    extension = file_path.suffix.lower()

    if extension in LANGUAGE_MAP:
        return LANGUAGE_MAP[extension]

    return "text"


def is_probably_binary(file_path: Path) -> bool:
    """
    Mendeteksi apakah file kemungkinan merupakan file binary.
    """

    try:
        with file_path.open("rb") as file:
            chunk = file.read(8192)

        if b"\x00" in chunk:
            return True

        # Jika MIME mengatakan image/audio/video/archive,
        # anggap binary.
        mime_type, _ = mimetypes.guess_type(str(file_path))

        if mime_type:
            if (
                mime_type.startswith("image/")
                or mime_type.startswith("audio/")
                or mime_type.startswith("video/")
            ):
                return True

        return False

    except (PermissionError, OSError):
        return True


def read_text_file(file_path: Path) -> str:
    """
    Membaca file dengan beberapa fallback encoding.
    """

    encodings = [
        "utf-8",
        "utf-8-sig",
        "cp1252",
        "latin-1",
    ]

    for encoding in encodings:
        try:
            return file_path.read_text(encoding=encoding)
        except UnicodeDecodeError:
            continue
        except (PermissionError, OSError) as error:
            return f"[ERROR: Tidak dapat membaca file: {error}]"

    return "[ERROR: Encoding file tidak dapat dikenali]"


def should_exclude_directory(
    directory: Path,
    excluded_dirs: set[str],
) -> bool:

    return directory.name in excluded_dirs


def should_exclude_file(
    file_path: Path,
    excluded_files: set[str],
    excluded_extensions: set[str],
) -> bool:

    if file_path.name in excluded_files:
        return True

    if file_path.suffix.lower() in excluded_extensions:
        return True

    return False


# ============================================================
# SCANNER
# ============================================================

def scan_project(
    project_root: Path,
    excluded_dirs: set[str],
    excluded_files: set[str],
    excluded_extensions: set[str],
    max_file_size: int,
):
    """
    Memindai seluruh project.

    Return:
        list[Path]
    """

    files = []

    for path in project_root.rglob("*"):

        if not path.is_file():
            continue

        # Cek parent directory.
        relative_parts = path.relative_to(project_root).parts

        if any(
            part in excluded_dirs
            for part in relative_parts[:-1]
        ):
            continue

        if should_exclude_file(
            path,
            excluded_files,
            excluded_extensions,
        ):
            continue

        try:
            size = path.stat().st_size
        except OSError:
            continue

        if size > max_file_size:
            continue

        if is_probably_binary(path):
            continue

        files.append(path)

    return sorted(
        files,
        key=lambda p: str(
            p.relative_to(project_root)
        ).lower()
    )


# ============================================================
# TREE
# ============================================================

def build_tree(project_root: Path, files: list[Path]) -> str:
    """
    Membuat representasi tree dari project.
    """

    tree = [f"📁 {project_root.name}/"]

    relative_files = [
        path.relative_to(project_root)
        for path in files
    ]

    directories = set()

    for relative_file in relative_files:
        parent = relative_file.parent

        while parent != Path("."):
            directories.add(parent)
            parent = parent.parent

    all_paths = list(directories) + relative_files

    all_paths.sort(
        key=lambda p: (
            len(p.parts),
            str(p).lower()
        )
    )

    for index, relative_path in enumerate(all_paths):

        depth = len(relative_path.parts)

        prefix = "│   " * (depth - 1)

        is_last = index == len(all_paths) - 1

        connector = "└── " if is_last else "├── "

        if relative_path in directories:
            name = f"📁 {relative_path.name}/"
        else:
            name = f"📄 {relative_path.name}"

        tree.append(
            f"{prefix}{connector}{name}"
        )

    return "\n".join(tree)


# ============================================================
# STATISTIK
# ============================================================

def calculate_statistics(
    project_root: Path,
    files: list[Path],
):
    total_size = 0
    total_lines = 0

    extensions = {}

    for file_path in files:

        try:
            size = file_path.stat().st_size
        except OSError:
            continue

        total_size += size

        extension = file_path.suffix.lower() or "[tanpa ekstensi]"

        extensions[extension] = (
            extensions.get(extension, 0) + 1
        )

        try:
            content = read_text_file(file_path)

            if content:
                total_lines += len(
                    content.splitlines()
                )

        except Exception:
            pass

    return {
        "total_files": len(files),
        "total_size": total_size,
        "total_lines": total_lines,
        "extensions": extensions,
    }


# ============================================================
# MARKDOWN GENERATOR
# ============================================================

def generate_markdown(
    project_root: Path,
    files: list[Path],
) -> str:

    stats = calculate_statistics(
        project_root,
        files,
    )

    generated_at = datetime.now().strftime(
        "%Y-%m-%d %H:%M:%S"
    )

    output = []

    # --------------------------------------------------------
    # HEADER
    # --------------------------------------------------------

    output.append(
        f"# Project Scrape — `{project_root.name}`"
    )

    output.append("")

    output.append(
        "> Dokumentasi otomatis struktur direktori, "
        "nama file, metadata, dan source code project."
    )

    output.append("")

    output.append(
        f"**Dibuat:** `{generated_at}`"
    )

    output.append("")

    # --------------------------------------------------------
    # STATISTIK
    # --------------------------------------------------------

    output.append("## 📊 Statistik Project")

    output.append("")

    output.append("| Informasi | Nilai |")
    output.append("|---|---:|")
    output.append(
        f"| Total file | {stats['total_files']} |"
    )
    output.append(
        f"| Total baris | {stats['total_lines']:,} |"
    )
    output.append(
        f"| Total ukuran | {format_size(stats['total_size'])} |"
    )

    output.append("")

    # --------------------------------------------------------
    # EXTENSION
    # --------------------------------------------------------

    output.append("### Distribusi File")

    output.append("")

    output.append("| Ekstensi | Jumlah |")
    output.append("|---|---:|")

    for extension, count in sorted(
        stats["extensions"].items(),
        key=lambda item: (-item[1], item[0]),
    ):
        output.append(
            f"| `{extension}` | {count} |"
        )

    output.append("")

    # --------------------------------------------------------
    # TREE
    # --------------------------------------------------------

    output.append("## 🌳 Struktur Project")

    output.append("")

    output.append("```text")

    output.append(
        build_tree(
            project_root,
            files,
        )
    )

    output.append("```")

    output.append("")

    # --------------------------------------------------------
    # FILE INDEX
    # --------------------------------------------------------

    output.append("## 📑 Daftar File")

    output.append("")

    output.append("| No. | File | Bahasa | Ukuran |")
    output.append("|---:|---|---|---:|")

    for index, file_path in enumerate(files, 1):

        relative_path = file_path.relative_to(
            project_root
        )

        try:
            size = file_path.stat().st_size
        except OSError:
            size = 0

        language = detect_language(file_path)

        output.append(
            f"| {index} | `{relative_path}` | "
            f"`{language}` | {format_size(size)} |"
        )

    output.append("")

    # --------------------------------------------------------
    # SOURCE CODE
    # --------------------------------------------------------

    output.append(
        "## 💻 Source Code"
    )

    output.append("")

    for index, file_path in enumerate(files, 1):

        relative_path = file_path.relative_to(
            project_root
        )

        language = detect_language(file_path)

        try:
            size = file_path.stat().st_size
        except OSError:
            size = 0

        content = read_text_file(file_path)

        output.append(
            f"### {index}. `{relative_path}`"
        )

        output.append("")

        output.append(
            f"- **Path:** `{relative_path}`"
        )

        output.append(
            f"- **Bahasa:** `{language}`"
        )

        output.append(
            f"- **Ukuran:** `{format_size(size)}`"
        )

        output.append("")

        output.append(
            f"```{language}"
        )

        output.append(content.rstrip())

        output.append("```")

        output.append("")

    return "\n".join(output)


# ============================================================
# MAIN
# ============================================================

def main():

    parser = argparse.ArgumentParser(
        description=(
            "Scrape struktur, nama file, metadata, "
            "dan source code sebuah project."
        )
    )

    parser.add_argument(
        "project",
        nargs="?",
        default=".",
        help="Lokasi folder project.",
    )

    parser.add_argument(
        "-o",
        "--output",
        default="project_scrape.md",
        help="Nama file output.",
    )

    parser.add_argument(
        "--max-size",
        type=int,
        default=5,
        help=(
            "Ukuran maksimum file dalam MB. "
            "Default: 5 MB."
        ),
    )

    parser.add_argument(
        "--include-env",
        action="store_true",
        help="Masukkan file .env.",
    )

    args = parser.parse_args()

    project_root = Path(
        args.project
    ).resolve()

    if not project_root.exists():

        print(
            f"[ERROR] Folder tidak ditemukan: "
            f"{project_root}"
        )

        return 1

    if not project_root.is_dir():

        print(
            f"[ERROR] Path bukan folder: "
            f"{project_root}"
        )

        return 1

    excluded_dirs = set(
        DEFAULT_EXCLUDED_DIRS
    )

    excluded_files = set(
        DEFAULT_EXCLUDED_FILES
    )

    excluded_extensions = set(
        DEFAULT_EXCLUDED_EXTENSIONS
    )

    if not args.include_env:
        excluded_files.add(".env")

    max_file_size = (
        args.max_size * 1024 * 1024
    )

    print("=" * 60)
    print("PROJECT SCRAPER")
    print("=" * 60)

    print(
        f"Project : {project_root}"
    )

    print(
        f"Output  : {args.output}"
    )

    print(
        f"Max file: {args.max_size} MB"
    )

    print("-" * 60)

    print("Memindai project...")

    files = scan_project(
        project_root=project_root,
        excluded_dirs=excluded_dirs,
        excluded_files=excluded_files,
        excluded_extensions=excluded_extensions,
        max_file_size=max_file_size,
    )

    print(
        f"Ditemukan {len(files)} file."
    )

    print("Membuat dokumentasi...")

    markdown = generate_markdown(
        project_root,
        files,
    )

    output_path = Path(
        args.output
    ).resolve()

    output_path.write_text(
        markdown,
        encoding="utf-8",
    )

    print("-" * 60)

    print(
        f"[SELESAI] Dokumentasi dibuat:"
    )

    print(output_path)

    print("=" * 60)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
