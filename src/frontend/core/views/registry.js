import { Views } from "../utils/views.js";
import { BucketView } from "./bucket-view/bucket-view.js";
import { FileView } from "./file-view/file-view.js";
import { StorageView } from "./storage-view/storage-view.js";
import { LoginView } from "./login-view/login-view.js";

customElements.define(Views.bucketView.tag, BucketView);
customElements.define(Views.fileView.tag, FileView);
customElements.define(Views.storageView.tag, StorageView);
customElements.define(Views.loginView.tag, LoginView);
