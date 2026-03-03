import os
import re

dir_path = './src/components'
# Match patterns like: from "package@1.2.3" or from '@scope/package@1.2.3'
# Group 1: from plus opening quote
# Group 2: Package name (scoped or not)
# Group 3: Closing quote
pattern = re.compile(r'(from\s+[\'"])(@?[a-zA-Z0-9\-/_]+)@[\d\.]+(-[a-zA-Z0-9\.]+)?([\'"])')

fixed_files = 0

for root, dirs, files in os.walk(dir_path):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                new_content = pattern.sub(r'\1\2\4', content)
                
                if content != new_content:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Fixed: {path}")
                    fixed_files += 1
            except Exception as e:
                print(f"Error processing {path}: {e}")

print(f"Total files fixed: {fixed_files}")
