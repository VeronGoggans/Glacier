import { Views } from "../../utils/views.js";
import { router } from "../../router.js";
import { registerShortcut, ShortCuts } from "../../Shortcuts.js";



export class Sidebar extends HTMLElement {
    isCollapsed = null;
    _storedState = null;
    _actions = {
        toggle: async () => this.toggle(),
    }


    async connectedCallback() {
        this.render();
        this.events();
        registerShortcut(ShortCuts.TOGGLE_SIDEBAR, this._actions.toggle);
    }


    render() {
        this.innerHTML = `
            <div class="draggable-section">
                <p class="glacier-name">Glacier <span>Storage</span></p>
            </div>
            <div class="sidebar-content">
              <div class="sidebar-content-upper">
                  <button data-view-id="${Views.bucketView.id}"><i class="bi bi-diagram-3"></i><span>Buckets</span></button>  
                  <button data-view-id="${Views.storageView.tag}"><i class="bi bi-sd-card"></i><span>Storage</span></button>
              </div>
    
              <div class="sidebar-content-lower">
                <button class="theme-btn"><i class="bi bi-sun"></i><span>Light</span></button>
                <button class="logout-btn"><i class="bi bi-box-arrow-left"></i><span>Logout</span></button>
              </div>
            </div>
        `
        this.setAttribute('data-state', 'collapsed');
        this._sidebarTabs = this.querySelectorAll('button');
        this._sidebarTabNames = this.querySelectorAll('button span');
        this._wrapper = document.querySelector('.wrapper');

        this.searchBtn = this.querySelector('[data-view-id="search_modal"]');
        this.notesBtn = this.querySelector('[data-view-id="notes_view_id"]');
        this.archiveBtn = this.querySelector('[data-view-id="archive_view_id"]');
        this.binBtn = this.querySelector('[data-view-id="trash_bin_view_id"]');
        this.settingBtn = this.querySelector('[data-view-id="settings_modal"]');
        this.helpBtn = this.querySelector('[data-view-id="help_modal"]');
        this.hideBtnIcon = this.querySelector('.hide-sidebar-btn i');

        this.buttonTooltips = [
            [this.notesBtn, 'Notes'],
            [this.archiveBtn, 'Archive'],
            [this.binBtn, 'Bin'],
            [this.settingBtn, 'Settings'],
            [this.helpBtn, 'Help']
        ];
    }


    async toggle(state = null, saveNewState = true) {
        const currentState = this.dataset.state;
        this._storedState = currentState;

        const newState = state || (currentState === 'collapsed' ? 'expanded' : 'collapsed');
        
        this.setAttribute('data-state', newState);
        this.isCollapsed = (newState === 'collapsed');

        this.buttonTooltips.forEach(([button, label]) => {
            if (this.isCollapsed) {
                button.setAttribute('data-tooltip', label);
                button.setAttribute('data-tooltip-position', 'right');
            } else {
                button.removeAttribute('data-tooltip');
                button.removeAttribute('data-tooltip-position');
            }
        });
    
        this.dispatchEvent(new CustomEvent('sidebar-toggle', { detail: newState, bubbles: true }))
        
        if (!saveNewState) return
    }


    /** @param { string } viewId */
    setActiveTab(viewId) {
        this._sidebarTabs.forEach((button) => 
            button.classList.remove('active-tab')
        );

        const activeTab = this.querySelector(`button[data-view-id="${viewId}"]`);
        if (activeTab) {
            activeTab.classList.add('active-tab');
        }
    }


    getState() {
        return this.dataset.state;
    }


    events() {
        this.addEventListener('click', async (event) => {
            const button = event.target.closest('.action-button');            
            if (!button) return

            const action = button.dataset.action;
            this._actions[action]?.();
        });
        
        this._sidebarTabs.forEach(tab => {
            tab.addEventListener('click', async (event) => {
                event.preventDefault();

                const button = event.target.closest('button[data-view-id]');
                const viewId = button?.getAttribute('data-view-id')
                let routeOptions = { viewId: viewId }

                if (viewId === 'none' || viewId === undefined) return
                
                await router.routeTo(routeOptions);
            });
        });
    }
}
