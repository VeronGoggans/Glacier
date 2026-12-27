import { Views } from "./utils/views.js";



const templates = {
    'storage-view-id': `<${Views.storageView.tag}></${Views.storageView.tag}>`,
    'bucket-view-id': `<${Views.bucketView.tag}></${Views.bucketView.tag}>`,
    'file-view-id': `<${Views.fileView.tag}></${Views.fileView.tag}>`,
    'login-view-id': `<${Views.loginView.tag}></${Views.loginView.tag}>`,
}


export class Router {

    async routeTo(params = {}) {
        this.pageWrapper = document.querySelector('.wrapper');
        this.viewWrapper = document.querySelector('.page-content .view');
        
        const { viewId } = params;
        this.wrapper.setAttribute('data-view-id', viewId);
        
        return new Promise((resolve) => {
            const observer = new MutationObserver(async (mutations, obs) => {
                if (this.viewWrapper.children.length) {
                    obs.disconnect();

                    switch (viewId) {

                        case Views.storageView.id:
                            break;

                        case Views.bucketView.id:
                            break;
                        
                        case Views.fileView.id:
                            break;
                        
                        case Views.loginView.id:
                            break;
                    }
                    // sidebar.setActiveTab(viewId)
                    resolve();
                }
            });
            observer.observe(this.viewWrapper, { childList: true });

            let view = this.viewWrapper.firstElementChild;
            if (view) {
                view.onDestroy?.(viewId);
            }

            const template = templates[viewId];
            
            this.viewWrapper.innerHTML = template;        
            this.viewWrapper.dispatchEvent(new CustomEvent('view-changed', {bubbles: true}));
        })
    }
}

export const router = new Router();
