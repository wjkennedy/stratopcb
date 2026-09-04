import * as THREE from 'three';
export declare class Render {
    Scene: THREE.Scene;
    Camera: THREE.OrthographicCamera | THREE.PerspectiveCamera;
    Renderer: THREE.WebGLRenderer;
    constructor(scene: THREE.Scene, camera: THREE.OrthographicCamera | THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer);
}
export interface RenderInitParams {
    AddResizeListener?: boolean;
    AddAnimationLoop?: boolean;
    AddAxesHelper?: boolean;
    AddOrbitControls?: boolean;
}
export declare function NewRenderByElement(el: HTMLDivElement, param: RenderInitParams): Render;
export declare function NewRenderByThreeInterface(scene: THREE.Scene, camera: THREE.PerspectiveCamera | THREE.OrthographicCamera, renderer: THREE.WebGLRenderer): Render;
