import { execFile } from "node:child_process";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

function playSound(): void {
	if (process.platform === "win32") {
		execFile(
			"powershell.exe",
			["-NoProfile", "-Command", "[System.Media.SystemSounds]::Asterisk.Play()"],
			() => {},
		);
	} else {
		process.stdout.write("\x07");
	}
}

export default function (pi: ExtensionAPI) {
	pi.on("agent_settled", async () => {
		playSound();
	});
}
