import os

def fix_imports(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    modified = False
    for i in range(len(lines)):
        line = lines[i]
        if 'import' in line and 'from' in line and '@' in line:
            # basic split check: `import X from "name@version";`
            if '"' in line or "'" in line:
                quote_char = '"' if '"' in line else "'"
                parts = line.split(quote_char)
                if len(parts) >= 3:
                    import_path = parts[1]
                    # check if the import path has an @ symbol (not the leading one like @radix-ui)
                    if import_path.startswith('@'):
                        # e.g., @radix-ui/react-accordion@1.1.2
                        pkg_parts = import_path.split('@')
                        # pkg_parts = ['', 'radix-ui/react-accordion', '1.1.2']
                        if len(pkg_parts) >= 3:
                            base_pkg = '@' + pkg_parts[1]
                            new_line = line.replace(f"{quote_char}{import_path}{quote_char}", f"{quote_char}{base_pkg}{quote_char}")
                            lines[i] = new_line
                            modified = True
                    else:
                        # e.g., lucide-react@0.487.0
                        pkg_parts = import_path.split('@')
                        if len(pkg_parts) >= 2:
                            base_pkg = pkg_parts[0]
                            new_line = line.replace(f"{quote_char}{import_path}{quote_char}", f"{quote_char}{base_pkg}{quote_char}")
                            lines[i] = new_line
                            modified = True

    if modified:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.writelines(lines)
        print(f"Fixed: {file_path}")

def scan_dir(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts'):
                fix_imports(os.path.join(root, file))

scan_dir('./src/components')
print("Complete.")
