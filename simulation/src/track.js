// Sân chạy: một vòng bầu dục đúng 50 m, hai đoạn thẳng 14 m và hai nửa đường tròn bán kính 3,5 m. Đơn vị mét.
import {PI,wrap} from './m.js';
export const ST=14, RC=(50-2*ST)/(2*PI), LEN=50, HW=.75;      // dài đoạn thẳng, bán kính tim đường, chu vi, nửa bề rộng làn
const ARC=PI*RC;
/* s chạy ngược chiều kim đồng hồ nhìn từ trên; s = 0 ở giữa đoạn thẳng dưới, xe hướng +x, cua về bên trái (−z) */
export function at(s,off=0){s=((s%LEN)+LEN)%LEN;let x,z,h,k=0;
  if(s<ST/2){x=s;z=RC;h=0}
  else if(s<ST/2+ARC){const a=(s-ST/2)/RC;x=ST/2+Math.sin(a)*RC;z=Math.cos(a)*RC;h=-a;k=-1/RC}
  else if(s<ST*1.5+ARC){x=ST/2-(s-ST/2-ARC);z=-RC;h=-PI}
  else if(s<ST*1.5+2*ARC){const a=(s-ST*1.5-ARC)/RC;x=-ST/2-Math.sin(a)*RC;z=-Math.cos(a)*RC;h=-PI-a;k=-1/RC}
  else{x=-ST/2+(s-ST*1.5-2*ARC);z=RC;h=-2*PI}
  return{x:x-Math.sin(h)*off,z:z+Math.cos(h)*off,h:wrap(h),k}}
/* điểm gần nhất trên tim đường: off > 0 là lệch phải */
export function near(x,z){let s,d;if(Math.abs(x)<=ST/2){if(z>0){s=x;d=z-RC}else{s=ST+ARC-x;d=-z-RC}}
  else{const c=Math.sign(x)*ST/2,dx=x-c,r=Math.hypot(dx,z);d=r-RC;s=x>0?ST/2+RC*Math.atan2(dx,z):ST*1.5+ARC+RC*Math.atan2(-dx,-z)}
  return{s:((s%LEN)+LEN)%LEN,off:d}}
