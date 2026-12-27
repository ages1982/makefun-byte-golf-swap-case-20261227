let r=require("fs"),{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=r.readdirSync(i)[0],b=r.readFileSync(i+"/"+n)
b=b.map(c=>(c|32)-97>>>0<26?c^32:c)
r.writeFileSync(o+"/"+n.replace(/in$/,"out"),b)
