import {makeModels} from "@/editions/v2/lib/project-models";
import {createModelRenderer} from "@/editions/v2/lib/model-renderer";
export function mount(canvas:HTMLCanvasElement){
 const models=makeModels();let index=0;let renderer=createModelRenderer(canvas,models[0]);let view={yaw:-.43,tilt:.24,zoom:1};
 const observer=new ResizeObserver(()=>renderer.draw(view));observer.observe(canvas);
 return {update(next:number,angle:number,scale:number,_dusk:boolean){if(next!==index){renderer.dispose();index=next;renderer=createModelRenderer(canvas,models[index]);}view={yaw:angle,tilt:.24,zoom:scale};renderer.draw(view);},dispose(){observer.disconnect();renderer.dispose();}};
 }
