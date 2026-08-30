exports.formatFileURL = (url = "") => {
    let result = "";
    switch (true) {
        case url.startsWith("https://") == true: result = url; break;
        case url.startsWith("http://") == true: result = url.replace("http://", "https://"); break;
        default: result = "https://" + url;
    }
    return result;
}