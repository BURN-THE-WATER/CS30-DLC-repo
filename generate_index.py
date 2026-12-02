from pathlib import Path

ROOT = Path(__file__).parent

IGNORE = {
    "fonts",
    "images",
    "libraries",
    "sounds",
    ".vscode",
    "__pycache__"
}

lines = []

# Find numbered course sections
sections = sorted(
    [
        p for p in ROOT.iterdir()
        if p.is_dir()
        and p.name[0].isdigit()
        and not p.name.startswith(".")
    ],
    key=lambda p: [int(x) if x.isdigit() else x
                   for x in p.name.split(".")]
)

for section in sections:

    projects = []

    # Find project folders
    for folder in section.iterdir():
        if (
            folder.is_dir()
            and not folder.name.startswith(".")
            and folder.name not in IGNORE
        ):
            # Prefer index.html, then sketch.js, then README.md
            if (folder / "index.html").exists():
                projects.append((folder.name, f"{folder.name}/"))
            elif (folder / "sketch.js").exists():
                projects.append((folder.name, f"{folder.name}/sketch.js"))
            elif (folder / "README.md").exists():
                projects.append((folder.name, f"{folder.name}/README.md"))

    # Find standalone project files
    for file in section.iterdir():
        if (
            file.is_file()
            and file.suffix in {".js", ".html"}
            and file.name not in {"generate_index.py"}
        ):
            projects.append((file.stem, file.name))

    # Skip empty sections
    if not projects:
        continue

    lines.append(f"## {section.name}\n")

    for name, target in sorted(projects):
        name = name.replace("_", " ")
        lines.append(f"- [{name}](./{section.name}/{target})")

    lines.append("")

# Update index.md
index = ROOT / "index.md"
content = index.read_text()

start = "<!-- PROJECTS_START -->"
end = "<!-- PROJECTS_END -->"

before, remainder = content.split(start, 1)
_, after = remainder.split(end, 1)

updated = (
    before
    + start + "\n"
    + "\n".join(lines)
    + end
    + after
)

index.write_text(updated)

print("Project index successfully generated!")