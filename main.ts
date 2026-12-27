import f from"fs";
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=f.readdirSync(i)[0],b=f.readFileSync(i+"/"+n);
b=b.map(c=>(c|32)-97>>>0<26?c^32:c);
f.writeFileSync(o+"/"+n.slice(0,-2)+"out",b);
