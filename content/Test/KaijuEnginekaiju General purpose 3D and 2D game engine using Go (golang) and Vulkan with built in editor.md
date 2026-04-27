[![kaiju-engine-logo](https://github.com/KaijuEngine/kaiju_media_files/raw/refs/heads/master/docs/index.md/kaiju_engine_text_wide_logo.png)](https://github.com/KaijuEngine/kaiju_media_files/raw/refs/heads/master/docs/index.md/kaiju_engine_text_wide_logo.png)

## Kaiju Engine

Kaiju is a 2D/3D game engine written in Go (Golang) backed by Vulkan. The goal of the engine is to use a modern, easy, systems level programming language, with a focus on simplicity, to create a new kind of game engine.

- 📄 2D / 🧊 3D Game Engine
- 🖥️ Built-in editor
- 🪟 Windows, 🐧 Linux, 🍎 Mac, 🤖 Android
- 🎊 Particle systems
- ⏯️ 2D/3D Animation
- 🎶 Music, SFX, and 3D sound sources
- 🔣 UI - Custom built system with optional HTML/CSS markup
- 🪄 Live shader updates on GLSL changes
- 🔌 Editor plugins support (via Go)
- 🚚 Faster builds than other game engines
- 🔥 Better performance than other game engines
- ⚠️
	🚧🏗️👷♂️ Work in progress, under heavy development

Check out our [project board](https://github.com/orgs/KaijuEngine/projects/1) for things we're workin' on.

## Sponsor the project

If you like the project, and would like to support it, please consider [becomming a sponsor on GitHub](https://github.com/sponsors/BrentFarris).

## Join the community

- [GitHub repository](https://github.com/KaijuEngine/kaiju)
- [Discord server](https://discord.gg/8rFPEu8U52)
- [Brent Farris on X/Twitter](https://twitter.com/ShieldCrush)
- [Mailing list](https://www.freelists.org/list/kaijuengine)

## ⚠️ WORK IN PROGRESS ⚠️

Though the engine is production ready, the editor ***is not***, feel free to join and contribute to its development.

For the latest updates, please join the [Discord](https://discord.gg/HYj7Dh7ke3) or check my [Twitter/X](https://twitter.com/ShieldCrush).

Please review the Ad-Hoc [editor readme](https://github.com/KaijuEngine/kaiju/blob/master/src/editor/README.md)

## Getting started building the engine/editor

You can choose to get running quickly by recursively cloning the repository. This will also download the [src/libs submodule](https://github.com/KaijuEngine/kaiju_prebuilts) that includes all the pre-built library files needed to compile. Or, you can build the dependency libraries yourself.

**NOTE:** On Windows, If you get an error with something like `libstdc++-6.dll` missing when you try to run, you may need to install mingw to get those libraries. We'll be looking at adding these to the prebuilts with [this issue](https://github.com/KaijuEngine/kaiju/issues/669).

### Clone the Repository with pre-built libraries

```
git clone --recurse-submodules https://github.com/KaijuEngine/kaiju.git
```

If you have Go, C build tools, platform libs, and Vulkan setup, you can start by running:

```
cd src
go build -tags="debug,editor" -o ../ ./
```

*Or just open the repository in VSCode (or other IDE) and begin debugging it.*

If your environment isn't setup, check out [this doc](https://github.com/KaijuEngine/kaiju/blob/master/docs/engine/build_from_source.md#prerequisites) on getting it setup. You can skip the library building steps (Soloud and Bullet3), you already have this libs from the submodule clone.

### Clone the Repository without pre-built libaries

```
git clone https://github.com/KaijuEngine/kaiju.git
```

If you clone in this way, you'll need to manually build the library dependencies yourself. Please view [this doc](https://github.com/KaijuEngine/kaiju/blob/master/docs/engine/build_from_source.md#building-soloud) for how to build Soloud and [this doc](https://github.com/KaijuEngine/kaiju/blob/master/docs/engine/build_from_source.md#building-bullet3) for how to build Bullet3.

## Documentation

To run the documentation locally, you need to install `mkdocs` and `mkdocs-material`.

1. Install dependencies:
```
pip install mkdocs mkdocs-material
```
2. Serve the documentation in watch mode:
```
mkdocs serve -w ./docs
```

## Kaiju Engine

An open source game engine and editor, written in Go backed by Vulkan.

## An editor, built in the engine

The editor is a testament to the engine's flexibility, because the editor itself is a game running in the engine.

editor.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801331-d45511a2-2e22-4f47-a738-4affdd1cfc45.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTMzMS1kNDU1MTFhMi0yZTIyLTRmNDctYTczOC00YWZmZGQxY2ZjNDUubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NDcyNjk0YTZkYzk5ZDgxMWZhMmQwMzkxMzY5OWVmMTMxYTQ4YTIwZDI5ZmUwMzJhYTY5MTZkY2FhYmRiN2U0ZCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.xmS7e4CnFAjc4o9SMoujMFL8-hqf8xINN_IQQdJ0qbQ" controls="controls"></video>

## 2D

Making 2D games is as simple as switching the editor to "2D" mode.

2d.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801631-a3b1b53f-43ce-47bc-b1a7-1aa43c25e1a0.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTYzMS1hM2IxYjUzZi00M2NlLTQ3YmMtYjFhNy0xYWE0M2MyNWUxYTAubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9Y2Y4ZGQyYTBkZjI5MWU4ZmY3NTg0Y2VjODhkNDlhYWUwN2E4MDIyZjhlNmNmMDNmYTEyOGJlOTA5YjE3N2Q3ZCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.bB6GW2bFKLv-iJPo4nUvEqwBYYJFMN_5W8I07Qf0Drs" controls="controls"></video>

## 3D

A completely custom built math library backs the 3D rendering.

3d.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801660-7b5b1eb3-06ba-4827-8399-525b40d1cf09.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTY2MC03YjViMWViMy0wNmJhLTQ4MjctODM5OS01MjViNDBkMWNmMDkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9YWVhODk0ZGY4NjIyMWQxMDE5ODk3YWQ3NzA3NGY1ZjBlODhjZDIyM2Q2ZWViNDIyYzgwZGQzZjRhOGJjZmJhYiZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.J1WrAmNI2wv7iK6h5L-vAfI940fEGICOtus7u07Euw0" controls="controls"></video>

## Particle systems

Compose multiple particle emitters into a system for stunning visual effects.

particle\_systems.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801684-09331b78-f426-47c1-ba62-b1b896f5259a.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTY4NC0wOTMzMWI3OC1mNDI2LTQ3YzEtYmE2Mi1iMWI4OTZmNTI1OWEubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NzU2NzViNTQ4M2ZlN2UzNjAyZTk0YjlmN2IxNTA2ZmYzYmI3ODUwNWI1MWZjYTYwOGZiNjI0MDQ2MmRjYWU2YSZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.XfBtygsnrIA_1gNMHwXWgXCpoj-rmJ2Y-z3TkAS6z48" controls="controls"></video>

## Animation

Full skeletal skinning, 2D sprite sheets, flip books, and material animations.

animation.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801721-4e9bb101-cb09-40c3-bb03-f2a1207a04f9.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTcyMS00ZTliYjEwMS1jYjA5LTQwYzMtYmIwMy1mMmExMjA3YTA0ZjkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9OGM5YWY3NTQxZWIwNjhkNmY1MDg3MmE1MGI0ODE1NzVlZWI0MWY2YjE5MTZiZDE3M2RhYjViZTMzMDliODAwNyZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.WqFKFViMM1t8PNbOQJbK63xJvi8hPKc8O4DeKzkndBg" controls="controls"></video>

## UI

A very fast, completely custom-built, retained-mode UI with the option of using HTML/CSS for markup.

ui.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801742-468b64c9-fb30-4b8a-83cf-1c7feee1a119.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTc0Mi00NjhiNjRjOS1mYjMwLTRiOGEtODNjZi0xYzdmZWVlMWExMTkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9N2IyNTI2MGQxOWM0Mzc1YjBhZGMzMWZiY2I4NTg2OTYwYTE0NGU0MDk4ZDE4ZTBiYTdkYzY1ZjJmZDU4MGI0ZiZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.YWe-Mqa7xhqRNZ8zDK6wfWvPs8DRlay-SX6o5oObbMw" controls="controls"></video>

## Physics

Simulate your worlds with 3D physics.

physics.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801766-3bd43af8-169e-405b-bd6a-44fbfc939afd.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTc2Ni0zYmQ0M2FmOC0xNjllLTQwNWItYmQ2YS00NGZiZmM5MzlhZmQubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9M2M2MTFlODBkNjlhNzYwMWEwNmRiYTYzNTVkNzBlYzEwMDkxNWI4Y2FiZDY1NDQ4MDQ0ZjBkYzdhN2NiOTY4NiZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.Rb4i5fHrCytYRjzXI42UcVCn4TG-unfFvnTfQGZm7yE" controls="controls"></video>

## Live shader updates

Easily visualize your GLSL shader code in real time.

live\_shader.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531801826-4b715014-ccc7-49f4-9740-d717a820665b.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMTgyNi00YjcxNTAxNC1jY2M3LTQ5ZjQtOTc0MC1kNzE3YTgyMDY2NWIubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9YThkMjEzMzZhNGU4MzRmZmYzZjhmYjUzZTFhNDZlNGRlNzQ4MGY5ZmQxY2RmMGUyZmQwZDliNmEyZDMyZjM1ZCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.RbMXsBK7XdlIxPlCN0f9y8hYiu2kQnYjSHsy2QOXRmg" controls="controls"></video>

## Development velocity

Unmatched edit-build-launch speed. Iterate quickly with incredibly fast build times.

development\_velocity.mp4<video src="https://private-user-images.githubusercontent.com/1002223/531802103-36bd06e8-dbe0-40ae-ab6a-8e8515949942.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMjEwMy0zNmJkMDZlOC1kYmUwLTQwYWUtYWI2YS04ZTg1MTU5NDk5NDIubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9OTI3MDE3NmZiNjFiZjYyMDNiZGU2YmI5NzI1ZjIwZjc5ZWY4NThjMTYzZmViZWIzZmM0OWRmNDdkMDhiZGM1ZSZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.BL9_mwdOiZGhIuDNJctT11cCHzUtjrhtIBSONL9BETg" controls="controls"></video>

## Cross platform

Create on Windows, Linux and Mac.

Deploy to Windows, Linux, Mac, and Android (more platforms added soon).

[![cross_platform](https://private-user-images.githubusercontent.com/1002223/531802055-75e56325-54aa-4133-8902-f1fd987c44f3.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMjA1NS03NWU1NjMyNS01NGFhLTQxMzMtODkwMi1mMWZkOTg3YzQ0ZjMucG5nP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9ODBjYWRkNjc1YWRmYzBiMTA3MDBlMTA1ZTc3ZDdiN2UwZWYzZjI0YTQ0YjlmYmY4MDRlOGNiZDVkMzA4YTRiZCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPWltYWdlJTJGcG5nIn0.aMcliZOBd5XpGD-n-khKg7bqmBqzgvF6BplSOh4r7bM)](https://private-user-images.githubusercontent.com/1002223/531802055-75e56325-54aa-4133-8902-f1fd987c44f3.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUzMTgwMjA1NS03NWU1NjMyNS01NGFhLTQxMzMtODkwMi1mMWZkOTg3YzQ0ZjMucG5nP1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9ODBjYWRkNjc1YWRmYzBiMTA3MDBlMTA1ZTc3ZDdiN2UwZWYzZjI0YTQ0YjlmYmY4MDRlOGNiZDVkMzA4YTRiZCZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPWltYWdlJTJGcG5nIn0.aMcliZOBd5XpGD-n-khKg7bqmBqzgvF6BplSOh4r7bM)

## Audio

Play sounds and music, even in 3D space, powered by Soloud.

## Editor overview

[(YouTube) Kaiju Engine Editor Introduction](https://www.youtube.com/watch?v=cmjX_M6lEZE)

### Editor plugins

kaiju-editor-plugins.mp4<video src="https://private-user-images.githubusercontent.com/1002223/526911778-4c7b7c65-f77b-47de-8d45-175dcb421afa.mp4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NzcyNTk4MjcsIm5iZiI6MTc3NzI1OTUyNywicGF0aCI6Ii8xMDAyMjIzLzUyNjkxMTc3OC00YzdiN2M2NS1mNzdiLTQ3ZGUtOGQ0NS0xNzVkY2I0MjFhZmEubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9QUtJQVZDT0RZTFNBNTNQUUs0WkElMkYyMDI2MDQyNyUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNjA0MjdUMDMxMjA3WiZYLUFtei1FeHBpcmVzPTMwMCZYLUFtei1TaWduYXR1cmU9NTdiZTU0YTI1Y2MxODMxNmVmYjlkYzVhZjJiZWNlNDcxODQ3Zjg3ZTA4M2MxMzY1Yzc2MmZhYmJjZDMyNWQxOSZYLUFtei1TaWduZWRIZWFkZXJzPWhvc3QmcmVzcG9uc2UtY29udGVudC10eXBlPXZpZGVvJTJGbXA0In0.UqshRmKBMchSZYhOMIhfHIJS_KeiPl1irRzDbk0hbBY" controls="controls"></video>

## Why Kaiju?

The current version of the base engine renders extremely fast, faster than most would think a garbage collected language could go. In my testing a release mode build of a game in Unity with nothing but a black background and a cube runs at about 1,600 FPS. In Kaiju, the same thing runs at around 5,400 FPS on the same machine. In fact, a complete game, with audio, custom cursors, real time PBR rendering with real time shadows, UI, and more runs at 2,712 FPS (in "debug" mode) [screenshots or it didn't happen](https://x.com/ShieldCrush/status/1943516032674537958).

## Why Go (golang)?

I love C, and because I love C and found out that Ken Thompson played a part in designing Go, I gave Go a chance. It has been such a joy to use and work with I decided to port my C game engine to Go. Go is a modern system-level language that allows me to write code the way I want to write code and even have the opportunity to do some crazy things if I want to (no strings attached). Also the simplicity and "just works" of writing Assembly code was a great boost to my happiness.

What's more, it's a language that other developers can easily learn and jump right into extending the engine/editor. No need for developers to re-figure out some bespoke macros or crazy templating nonsense. It's flat, easy, straight forward, and the foot-gun is hidden behind some walls, but there if you want it. Furthermore, developers can write their games in Go directly, no need for some alternative language that is different from the engine code (but we'll include Lua for modding).

## What about the Garbage Collector?!

I am creating this section because I get asked about it when I mention "Go", possibly not realizing that most public game engines use a garbage collector (GC).

The GC is actually a feature I'm happy with (shocker coming from a C guy). Well, the reason is simple, if you're going to make a game engine that the public will use and needs to be stable, you need a garbage collector. Unity has C# (and possibly an internal GC as well), Unreal has a GC (and it could use a tune up if you ask me), Godot has a GC albeit their scripting language or when you use C#. It is actually very important for public engines to have a GC because people are only human and make a lot of mistakes, mistakes they'll blame on you (the engine developer) before they blame themselves.

Coincidentally, the overall design I have for the engine plays very well with the GC and last I measured, I have a net-0 heap allocation while running (may need a new review). If you don't abuse the GC, you shouldn't generally feel it, it runs concurrently as well.

I'll be the first to admit, I think the developers of Go can create a better GC than I can, and probably better than Unreal and Unity too.

[![Star History Chart](https://camo.githubusercontent.com/70c37a445c65bbef5f0f983ea3e8b15e8ec1db499391c685c1eb2761cb5f22b5/68747470733a2f2f6170692e737461722d686973746f72792e636f6d2f7376673f7265706f733d4b61696a75456e67696e652f6b61696a7526747970653d44617465)](https://star-history.com/#KaijuEngine/kaiju&Date)