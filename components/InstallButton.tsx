"use client";

import HecateAvatar from "@/components/HecateAvatar";

export default function InstallButton({ installUrl }: { installUrl: string }) {
  return (
    <a className="button button-primary install-button" href={installUrl}>
      <HecateAvatar color="green" expression="excited" size={22} />
      Add to Hecate Bot
      <span aria-hidden="true">↗</span>
    </a>
  );
}
