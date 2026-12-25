// A small garland fitted to the resting portrait and each frame of the walk.
function blossom(cx,cy,r,color){
 const petals=[0,60,120,180,240,300].map(a=>'<ellipse rx="5.5" ry="7.5" cy="-7" transform="rotate('+a+')"/>').join('')
 return '<g transform="translate('+cx+' '+cy+') scale('+r+')" stroke="#904636" stroke-width="1" fill="'+color+'">'+petals+'<circle r="5" fill="#ffcc4d"/><circle cy="-1.5" cx="-1" r="1.5" fill="#fff6bb" stroke="none"/></g>'
}
export const crown=`<svg class="flower-crown" aria-hidden="true" viewBox="0 0 120 55">
 <path d="M10 44Q45 10 110 31" stroke="#456042" stroke-width="6" fill="none"/>
 <g fill="#719554" stroke="#364f32" stroke-width="1.4">
 <path d="M22 42Q0 45 2 24Q18 27 22 42M27 37Q7 29 14 12Q30 20 27 37M53 27Q34 22 38 3Q56 11 53 27M67 26Q67 5 82 3Q87 19 67 26M92 28Q97 6 114 7Q108 23 92 28M96 33Q111 18 119 32Q107 42 96 33"/>
 </g>
 ${blossom(16,41,.8,'#ffbd72')}${blossom(34,30,.94,'#fffce9')}${blossom(103,31,.81,'#ff9077')}${blossom(82,25,1,'#fffdf0')}${blossom(57,22,1.23,'#f37d76')}
</svg>`
