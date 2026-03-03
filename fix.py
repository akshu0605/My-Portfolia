import os
import re

dir_path = './src/components'
pattern = re.compile(r'(from\s+[\'"])([^@\'"]+?)@[0-9\.\-a-zA-Z]+([\'"])')

for root, dirs, files in os.walk(dir_path):
    for file in files:
        if file.endswith('.tsx') or file.endswith('.ts'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
                
            new_content = pattern.sub(r'\1\2\3', content)
            
            if content != new_content:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Fixed imports in: {path}")

print("Done.")
