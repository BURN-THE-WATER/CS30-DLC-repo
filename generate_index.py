
from pathlib import Path

ROOT = Path(__file__).parent

# Folders that aren't actual projects
IGNORE = {
    "fonts",
    "images",
    "libraries",
    "sounds",
    "__pycache__"
}

lines = []

# Find numbered course sections
sections = sorted(
    [p for p in ROOT.iterdir()
     if p.is_dir() and p.name[0].isdigit()],
    key=lambda p: [int(x) if x.isdigit() else x
                   for x in p.name.split(".")]
)

for section in sections:
    lines.append(f"## {section.name}\n")

    projects = sorted(
        [
            p for p in section.iterdir()
            if p.is_dir()
            and not p.name.startswith(".")
            and p.name not in IGNORE
        ],
        key=lambda p: p.name.lower()
    )

    if projects:
        for project in projects:
            name = project.name.replace("_", " ")
            lines.append(
                f"- [{name}](./{section.name}/{project.name}/)"
            )
    else:
        lines.append("*No listed projects yet.*")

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