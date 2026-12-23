import{readdirSync as R,readFileSync as F,writeFileSync as W}from"fs";
const E=process.env,I=E.MAKEFUN_INPUT_DIR||"/input",O=E.MAKEFUN_OUTPUT_DIR||"/output",N=R(I)[0],K=x=>x.split("\t")[1].replace(/\d+/g,d=>(BigInt(d)+"").padStart(99,0)),A=(F(I+"/"+N)+"").slice(0,-1).split("\n").sort((a,b)=>(K(a)>K(b))-(K(a)<K(b)));
W(O+"/"+N.slice(0,-2)+"out",A.join("\n")+"\n");
