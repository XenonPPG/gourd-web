export function Download(file: File) {
    const url = URL.createObjectURL(file);

    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();

    document.removeChild(a);
    URL.revokeObjectURL(url);
}