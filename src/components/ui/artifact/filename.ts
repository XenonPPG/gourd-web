import type {ArtifactType} from "@/stores/client.ts";

const MAX_FILE_NAME_LENGTH = 18;

export function ExceedsFileNameLengthLimit(name: string): boolean {
    return name.length > MAX_FILE_NAME_LENGTH;
}

export function TrimFileName(name: string): string {
    return name.slice(0, MAX_FILE_NAME_LENGTH).trimEnd();
}

export function FileNameFromArtifact(artifact: ArtifactType, trim: boolean): string {
    const parts = artifact.file.name.split(".");
    const name = parts[0]!;
    if (parts.length == 1) {
        return name;
    }
    parts.pop();
    if (!trim || !ExceedsFileNameLengthLimit(name)) {
        return name;
    }
    return `${TrimFileName(name)}<span class="text-muted">...</span>`;
}