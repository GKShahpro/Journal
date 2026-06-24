const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'components', 'AISetupWizard.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace escaped backticks and dollar signs
content = content.replace(/\\`/g, '`');
content = content.replace(/\\\${/g, '${');

fs.writeFileSync(filePath, content);
console.log("Fixed escapes in AISetupWizard.tsx");
