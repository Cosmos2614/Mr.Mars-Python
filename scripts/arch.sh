#!/bin/sh
set -eu
repo=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
stage=$(mktemp -d "$repo/mr-mars-arch.XXXXXX")
trap 'rm -rf -- "$stage"' EXIT
dpkg-deb -x "$repo/mr-mars-python_1.2.6_all.deb" "$stage"
install -d "$stage/usr/share/licenses/mr-mars-python"
cp "$stage/usr/share/doc/mr-mars-python/copyright" "$stage/usr/share/licenses/mr-mars-python/LICENSE"
cat > "$stage/.PKGINFO" <<INFO
pkgname = mr-mars-python
pkgbase = mr-mars-python
pkgver = 1.2.6-1
pkgdesc = Curso de Python 3 en español para estudiar sin conexión
url = https://cosmos2614.github.io/Mr.Mars-Python/
builddate = $(date +%s)
packager = Mr.Mars
size = $(du -sb "$stage/usr" | cut -f 1)
arch = any
license = custom
depend = python
depend = xdg-utils
optdepend = firefox: navegador para abrir el curso
optdepend = chromium: navegador para abrir el curso
INFO
tar --owner=0 --group=0 -C "$stage" -cf - .PKGINFO usr | zstd -T0 -q -f -o "$repo/mr-mars-python-1.2.6-1-any.pkg.tar.zst"
