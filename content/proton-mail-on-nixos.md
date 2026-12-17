---
date: 2026-12-17
publish: true
---

# Proton Mail on NixOS

Recently, I tried switching to Proton and then realised it's not that easy
to use with the Thunderbird client on NixOS. Here I'm sharing my experience and
the setup that worked for me.

## Why Proton in the first place?

My main motivation was having an email address at my personal domain. But at
the same time, I was equally curious to try some alternatives to Google and
Microsoft. Fortunately, nowadays there are plenty to choose from.

|Provider|Plan|Cost per year|Custom domains|Email client|Encryption|
|--------|----|-------------|--------------|------------|----------|
|Proton|Mail Plus|$47.88|Yes|Supported via Proton Mail Bridge|E2E mail and calendar encryption out of the box|
|Mailbox|Standard|$36.00|Yes|Supported|Encryption of mail can be set up with PGP|
|Aster|Star|$28.99|Yes|Supported via Aster Bridge|E2E mail and calendar encryption out of the box|
|Tuta|Revolutionary|$36.00|Yes|Not supported|E2E mail and calendar encryption out of the box|

Here is a list of providers that I considered along with features I found
important. Even though it is kinda pricey, in the end I chose Proton over Mailbox
mostly because I liked the idea of end-to-end encryption working out of the box and
because I already had an account. Maybe later I'll switch to Mailbox with my
local PGP key for encryption. We'll see...

Though I was a little surprised by the fact that you can't just connect your
email client to Proton's IMAP and SMTP servers. Instead, you need a separate
piece of software called Proton Mail Bridge that serves IMAP and SMTP locally.

## Setting up secret service

Proton Mail Bridge requires a secret service for it to work correctly. I had
already been using KeePassXC for a while to manage my passwords, so using it as
a secret service for Proton Mail Bridge made sense. However, it wasn't that
straightforward to make them work together. There are some caveats to be aware
of.

First of all, your KeePassXC database must be exposed to the secret service
interface. To check this, you can run the command below with your database unlocked:
```bash
busctl --user introspect org.freedesktop.secrets /org/freedesktop/secrets/aliases/default
```

If your database is available through the secret service, you should see a list of
properties. In that case, Proton Mail Bridge will be able to find your database
and interact with it. If that's not the case, check the **Tools > Settings >
Secret Service Integration** tab in the KeePassXC UI and add your database there:

![Exposed Databases Screenshot](/proton-mail-on-nixos_screenshot_1.png)

Another error I encountered with KeePassXC was:
```
WARN[Dec 17 11:26:26.849] Captured message message="Could not load/create vault key" reportID=29ebc331d2854730acfe1c5a122db123
ERRO[Dec 17 11:26:26.849] Could not load/create vault key error="could not check for vault key: could not get keychain item: failed to get secret: org.freedesktop.Secret.Error.IsLocked"
WARN[Dec 17 11:26:26.863] The vault key could not be retrieved; the vault will not be encrypted
```

As I understood it, this happens because unlocking is not triggered when Proton
Mail Bridge tries to retrieve a secret. To fix this, you have to disable the
"Confirm when passwords are retrieved by clients" setting inside **Tools >
Settings > Secret Service Integration** tab:

![Secret Service Settings](/proton-mail-on-nixos_screenshot_2.png)

Considering all of the above, your Home Manager Nix config for KeePassXC could look
like this:

```nix
{
  programs.keepassxc = {
    enable = true;
    settings = {
      FdoSecrets = {
        Enabled = true; # Enable Secret Service Integration
        ConfirmAccessItem = false;
      };
    };
  };
}
```

## Installing Proton Mail Bridge

Fortunately, it was already packaged for Nix. You can add it to your Home Manager
configuration as easily as this:

```nix
{pkgs, ...}: {
  home.packages = [pkgs.protonmail-bridge-gui];
}
```

After rebuilding your system and starting and unlocking KeePassXC for the first time, you
should be able to just run `protonmail-bridge-gui` from your terminal or
desktop environment. Now you can log into your Proton account and Proton Mail
Bridge will show you connection settings and credentials for your email client.

## Autostart

Starting everything manually wasn't fun even the first time, so I quickly ended up
configuring systemd services for KeePassXC and Proton Mail Bridge.

```nix
{config, ...}: {
  systemd.user.services.keepassxc = {
    Unit = {
      Description = "KeePassXC secret service";
      After = "graphical-session.target";
    };

    Service = {
      Type = "dbus";
      BusName = "org.freedesktop.secrets";
      ExecStart = "${config.programs.keepassxc.package}/bin/keepassxc";
      Restart = "always";
    };

    Install = {
      WantedBy = ["graphical-session.target"];
    };
  };
}
```

This should open a KeePassXC window on startup. Now, because Proton Mail Bridge
requires the secret database to be unlocked, it needs a way to wait until it
is. This can be done by adding a oneshot systemd service querying the database's
`Locked` property:

```nix
{
  systemd.user.services.keepassxc-unlocked = {
    Unit = {
      Description = "KeePassXC database unlocked";
      After = "keepassxc.service";
      Requires = "keepassxc.service";
    };

    Service = {
      Type = "oneshot";
      ExecStart = ''|until busctl --user get-property \
        org.freedesktop.secrets \
        /org/freedesktop/secrets/aliases/default \
        org.freedesktop.Secret.Collection \
        Locked | grep -q false; do sleep 5; done
      '';
      RemainAfterExit = true;
    };
  };
}
```

Finally, a Proton Mail Bridge autostart service can be defined depending on
`keepassxc-unlocked.service`:

```nix
{pkgs, ...}: {
  systemd.user.services.protonmail-bridge = {
    Unit = {
      Description = "Proton Mail Bridge: connects email client to Proton mailbox";
      After = "graphical-session.target";
      Requires = "keepassxc-unlocked.service";
    };

    Service = {
      Type = "exec";
      ExecStart = "${pkgs.protonmail-bridge-gui}/bin/protonmail-bridge-gui --no-window";
      Restart = "on-failure";
    };

    Install = {
      WantedBy = ["graphical-session.target"];
    };
  };
}
```

## Final thoughts

Although it took some effort, I'm pretty content with the result. In my opinion,
most of the problems came from the interaction between KeePassXC and Proton Mail Bridge and
probably could be avoided if another secret service was used. As always, the full
configuration can be found on my [GitHub](https://github.com/buglight/nixos-config).

If I missed something, feel free to contact me by email. I hope you won't spend
as much time as I did setting up an email client...
