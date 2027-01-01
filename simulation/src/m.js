// Hàm toán dùng chung, không phụ thuộc Three.js nên chạy được cả trong Node.
export const PI=Math.PI, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, wrap=a=>{a=(a+PI)%(2*PI);return a<0?a+PI:a-PI}, smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
export const nf=(v,d=1)=>(Math.abs(v)<.5*10**-d?0:v).toFixed(d).replace('.',',');
