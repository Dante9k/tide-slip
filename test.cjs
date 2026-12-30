const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {coast,scenes}=require('./coast.js');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const blank=()=>({setAttribute(){},replaceChildren(){},click(){},remove(){}});
const nodes={},buttons=[blank(),blank(),blank()],exportsSeen=[];
const box={document:{documentElement:{},getElementById:id=>nodes[id]??=blank(),querySelectorAll:()=>buttons,
 createElement:()=>({...blank(),toBlob(cb){cb({})}}),body:{append(){}}},location:{hash:'#zh'},URL:{createObjectURL:()=>'',revokeObjectURL(){}},Image:class{},scenes,
 coast:(c,p,s)=>{if(c.width)exportsSeen.push([c.width,c.height,s])}};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],box);
assert.equal(typeof coast,'function');
for(let i=0;i<3;i++){
 buttons[i].onclick();nodes.save.onclick();
 assert.deepEqual(exportsSeen[i],[1440,3200,scenes[i][1]]);
}
const cn=nodes.line.textContent;
nodes.lang.onclick();assert.notEqual(cn,nodes.line.textContent);assert.equal(box.location.hash,'en');
for(let i=0;i<100;i++){let prev=nodes.name.textContent;nodes.draw.onclick();assert.ok(nodes.name.textContent);assert.notEqual(prev,nodes.name.textContent)}
console.log('OK: 3 scenes, export dimensions, bilingual text, 100 nonrepeating draws');
