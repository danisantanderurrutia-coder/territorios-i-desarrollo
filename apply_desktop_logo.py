import os
import subprocess
import shutil
from PIL import Image

project_dir = "/Users/danielsantander/Documents/Ciencia i Territorio"
assets_dir = os.path.join(project_dir, "assets")
logo_png_path = os.path.join(assets_dir, "logo_isotype.png")
desktop_dir = "/Users/danielsantander/Desktop"

desktop_command = os.path.join(desktop_dir, "Abrir Ciencia i Territorio.command")
local_command = os.path.join(project_dir, "Abrir_Ciencia_i_Territorio.command")
app_bundle_path = os.path.join(desktop_dir, "Ciencia i Territorio.app")

print("--- 1. Generating macOS .icns Iconset ---")
iconset_dir = os.path.join(assets_dir, "AppIcon.iconset")
os.makedirs(iconset_dir, exist_ok=True)

base_img = Image.open(logo_png_path).convert("RGBA")

# standard macOS icon resolutions
sizes = [
    ("icon_16x16.png", 16),
    ("icon_16x16@2x.png", 32),
    ("icon_32x32.png", 32),
    ("icon_32x32@2x.png", 64),
    ("icon_128x128.png", 128),
    ("icon_128x128@2x.png", 256),
    ("icon_256x256.png", 256),
    ("icon_256x256@2x.png", 512),
    ("icon_512x512.png", 512),
    ("icon_512x512@2x.png", 1024),
]

for filename, sz in sizes:
    resized = base_img.resize((sz, sz), Image.Resampling.LANCZOS)
    resized.save(os.path.join(iconset_dir, filename), "PNG")

icns_path = os.path.join(assets_dir, "app_icon.icns")
subprocess.run(["iconutil", "-c", "icns", iconset_dir, "-o", icns_path], check=True)
shutil.rmtree(iconset_dir)
print(f"Generated ICNS: {icns_path}")

print("--- 2. Creating macOS App Bundle ---")
app_contents = os.path.join(app_bundle_path, "Contents")
app_macos = os.path.join(app_contents, "MacOS")
app_resources = os.path.join(app_contents, "Resources")

os.makedirs(app_macos, exist_ok=True)
os.makedirs(app_resources, exist_ok=True)

# Copy .icns to Resources
shutil.copy(icns_path, os.path.join(app_resources, "AppIcon.icns"))

# Write Info.plist
info_plist_content = """<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key>
    <string>Ciencia i Territorio</string>
    <key>CFBundleIconFile</key>
    <string>AppIcon</string>
    <key>CFBundleIdentifier</key>
    <string>com.cienciaterritorio.app</string>
    <key>CFBundleName</key>
    <string>Ciencia i Territorio</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0.0</string>
</dict>
</plist>
"""
with open(os.path.join(app_contents, "Info.plist"), "w", encoding="utf-8") as f:
    f.write(info_plist_content)

# Write Executable Script
exec_script_path = os.path.join(app_macos, "Ciencia i Territorio")
exec_script_content = f"""#!/bin/bash
cd "{project_dir}"
python3 run_local_server.py
"""
with open(exec_script_path, "w", encoding="utf-8") as f:
    f.write(exec_script_content)

os.chmod(exec_script_path, 0o755)
print(f"Created App Bundle: {app_bundle_path}")

print("--- 3. Setting Custom Icon on Desktop Shortcut & App Bundle ---")

def apply_icon(target_file):
    if not os.path.exists(target_file):
        print(f"Skipping non-existent file: {target_file}")
        return
    applescript = f'''
    use framework "AppKit"
    use scripting additions
    set imagePath to "{logo_png_path}"
    set filePath to "{target_file}"
    set img to current application's NSImage's alloc()'s initWithContentsOfFile:imagePath
    current application's NSWorkspace's sharedWorkspace()'s setIcon:img forFile:filePath options:0
    '''
    res = subprocess.run(["osascript", "-e", applescript], capture_output=True, text=True)
    print(f"Applied icon to {target_file} -> result: {res.stdout.strip()} (err: {res.stderr.strip()})")

apply_icon(desktop_command)
apply_icon(local_command)
apply_icon(app_bundle_path)

# Refresh Finder desktop items
subprocess.run(["touch", desktop_dir])
print("Done! Icon successfully applied to desktop shortcut and app bundle.")
