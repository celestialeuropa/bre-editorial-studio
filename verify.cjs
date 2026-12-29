const fs = require('node:fs');
const assert = require('node:assert/strict');
for (let i = 1; i <= 9; i++) {
  const img = fs.readFileSync('edition/Studio-0' + i + '.png');
  assert.equal(img.toString('ascii', 1, 4), 'PNG');
  assert.equal(img.readUInt32BE(16), 1600);
  assert.equal(img.readUInt32BE(20), 2000);
}
assert.deepEqual(fs.readdirSync('assets').sort(), ['z14.jpg','z25.jpg','z35.jpg','z40.jpg']);
function inspect(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    if (['.git','node_modules'].includes(entry.name)) continue;
    const file = dir + '/' + entry.name;
    if (entry.isDirectory()) inspect(file);
    else assert.doesNotMatch(fs.readFileSync(file,'latin1'), /notion\.(com|so)\/|notion-file-block[:]|libfile[_]|\/workspace\/|\/mnt\/data\/|@gmail\.com|github_pat[_]/i, file);
  }
}
inspect('.');
console.log('Nine pages, four artwork files and public-link checks passed.');
