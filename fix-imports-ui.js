const fs = require('fs');
const path = require('path');

const uiDir = './src/components/ui/';
const files = fs.readdirSync(uiDir)
    .filter(f => f.endsWith('.tsx') || f.endsWith('.ts'))
    .map(f => path.join(uiDir, f));

let successCount = 0;

files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');

    // We want to match: `from "@radix-ui/react-dialog@1.1.6"` -> `from "@radix-ui/react-dialog"`
    // Or: `from "lucide-react@0.487.0"` -> `from "lucide-react"`
    // We match the package name, and discard the @version part before the closing quote
    const regex = /(from\s+['"])(@?[a-z0-9\-]+\/?[a-z0-9\-]+)@[0-9\.\-a-z]+(['"])/gi;

    const newContent = content.replace(regex, '$1$2$3');

    if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        console.log('Fixed', file);
        successCount++;
    }
});

console.log('Finished processing. Updated: ' + successCount + ' files.');
