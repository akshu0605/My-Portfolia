import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

function getFiles(d: string): string[] {
    let results: string[] = [];
    const list = readdirSync(d);
    list.forEach(file => {
        const filePath = join(d, file);
        const stat = statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(getFiles(filePath));
        } else {
            results.push(filePath);
        }
    });
    return results;
}

try {
    let count = 0;
    const files = getFiles('./src/components');

    files.forEach(file => {
        if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            const content = readFileSync(file, 'utf8');

            const regex = /(from\s+['"])(@?[a-z0-9\-]+\/?[a-z0-9\-]+)@[0-9\.\-a-z]+(['"])/gi;

            const newContent = content.replace(regex, '$1$2$3');

            if (content !== newContent) {
                writeFileSync(file, newContent, 'utf8');
                console.log(`Updated: ${file}`);
                count++;
            }
        }
    });
    console.log(`Successfully updated ${count} typescript files.`);
} catch (err) {
    console.error("Error occurred: ", err);
}
