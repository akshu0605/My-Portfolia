const fs = require('fs');
const path = require('path');

const dir = './src/components';

function getFiles(d) {
    let results = [];
    const list = fs.readdirSync(d);
    list.forEach(file => {
        file = path.join(d, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(getFiles(file));
        } else {
            results.push(file);
        }
    });
    return results;
}

try {
    let count = 0;
    const files = getFiles(dir);

    files.forEach(file => {
        if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            const content = fs.readFileSync(file, 'utf8');

            // Match something like "lucide-react@0.487.0" or "@radix-ui/react-dialog@1.1.6"
            // Groups: 
            // 1. the word 'from' and whitespace and opening quote
            // 2. the package name including `@` prefix and `/` (e.g. @radix-ui/react-dialog or lucide-react)
            // 3. the `@` separator (matched literally) and version numbers
            // 4. the closing quote
            const regex = /(from\s+['"])(@?[a-z0-9\-]+\/?[a-z0-9\-]+)@[0-9\.\-a-z]+(['"])/gi;

            const newContent = content.replace(regex, '$1$2$3');

            if (content !== newContent) {
                fs.writeFileSync(file, newContent, 'utf8');
                console.log(`Updated: ${file}`);
                count++;
            }
        }
    });
    console.log(`Successfully updated ${count} typescript files.`);
} catch (err) {
    console.error("Error occurred: ", err);
}
