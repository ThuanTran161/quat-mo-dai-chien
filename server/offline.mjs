import {build} from 'esbuild';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url)),pub=path.join(base,'public');
let artifact;
async function pack(){
  const assets=new Map();
  const embed=async(name,mime)=>{
    if(!assets.has(name))assets.set(name,'data:'+mime+';base64,'+(await readFile(path.join(pub,name))).toString('base64'));
    return assets.get(name);
  };
  const bundle=await build({absWorkingDir:base,entryPoints:['public/app.mjs'],bundle:true,write:false,minify:true,format:'iife',target:'es2022',
    plugins:[{name:'local-game-assets',setup(b){
      b.onResolve({filter:/^\/shared\/engine\.mjs$/},()=>({path:path.join(base,'shared/engine.mjs')}));
      b.onResolve({filter:/^\/vendor\/phaser\.mjs$/},()=>({path:path.join(base,'node_modules/phaser/dist/phaser.esm.min.js')}));
    }}],
    define:{'import.meta.url':'window.location.href'},logLevel:'silent'});
  let css=await readFile(path.join(pub,'app.css'),'utf8');
  for(const [name,mime] of [['headline.ttf','font/ttf'],['body.ttf','font/ttf'],['festival.jpg','image/jpeg']])css=css.replace('/'+name,await embed(name,mime));
  for(const id of ['noel','dinh','denlong','phaohoa','tramsen','dinhmay','nuilua','bienngoc','rungtre','cungtrang','hoangthanh','rungdao','thapset','samac','thienha'])css+=' .map[data-map="'+id+'"] .map-art{background-image:url('+await embed('map-'+id+'.jpg','image/jpeg')+')!important}';
  css+=' #portable-download,.portable [data-act="friends"],.portable [data-page="closet"],.portable .account{display:none}';
  const html=(await readFile(path.join(pub,'index.html'),'utf8'))
    .replace('<body>','<body class="portable">').replace(/<link rel="manifest"[^>]+>/,'').replace(/<link rel="apple-touch-icon"[^>]+>/,'')
    .replaceAll('/icon.svg',await embed('icon.svg','image/svg+xml'))
    .replace('<link rel="stylesheet" href="/app.css">',()=>'<style>'+css+'</style><style data-qm-court>'+courtCss+'</style>')
    .replace('<script type="module" src="/app.mjs"></script>',()=>'<script>'+bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script>');
  const notices=await Promise.all(['public/Barlow-OFL.txt','public/Vietnam-OFL.txt','node_modules/phaser/LICENSE.md'].map(f=>readFile(path.join(base,f),'utf8')));
  return Buffer.from(html.replace(/<\/body><\/html>\s*$/,()=>'<script type="text/plain" id="asset-licenses">'+notices.join('\n\n')+'</script></body></html>'));
}
const courtCss=await readFile(path.join(pub,'court.css'),'utf8');
export function offlineGame(){artifact??=pack().catch(err=>{artifact=null;throw err;});return artifact;}
