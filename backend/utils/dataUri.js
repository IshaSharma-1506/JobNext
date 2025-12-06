import DataUriParser from "datauri/parser.js";

import path from "path"
const getDataUri = (file) => { //file ka path yha aayega
    const parser = new DataUriParser();
    const extName = path.extname(file.originalname).slice(1);
    return parser.format(extName, file.buffer);
}
export default getDataUri;