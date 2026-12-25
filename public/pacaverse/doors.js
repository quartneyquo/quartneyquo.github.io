// Public houses are real links, including for long press and open-in-new-tab.
// Only a house without a public destination uses its built-in activity.
export function createDoors(houses,{earn,enter,navigate}){
 const byId=new Map(houses.map(h=>[h.id,h]))
 function door(id,attrs,body=''){
  const h=byId.get(id)
  return h?.url
   ? `<a href="${h.url}" draggable="false" rel="noreferrer" ${attrs}>${body}</a>`
   : `<button type="button" ${attrs}>${body}</button>`
 }
 function launch(id,source){
  const h=byId.get(id)
  if(!h)return
  if(!h.url){enter(h);return}
  earn('visit:'+id)
  earn('launch:'+id)
  // Taps on painted links use native navigation. Enter and the atlas use
  // the same URL synchronously, without waiting for a walk or a dialog.
  if(!source?.hasAttribute('href'))navigate(h.url)
 }
 return {door,launch}
}
