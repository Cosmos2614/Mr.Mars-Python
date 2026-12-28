#!/bin/sh
set -eu

if [ "$#" -ne 2 ]; then
    printf 'Uso: sh scripts/debian.sh VERSION ARCHIVO.deb\n' >&2
    exit 2
fi

version=$1
output=$2
repo=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
dpkg --validate-version "$version"

stage=$(mktemp -d "${TMPDIR:-$repo}/mr-mars-deb.XXXXXX")
trap 'rm -rf -- "$stage"' EXIT
chmod 755 "$stage"

app="$stage/usr/share/mr-mars-python"
docs="$stage/usr/share/doc/mr-mars-python"
icons="$stage/usr/share/icons/hicolor/192x192/apps"
install -d "$stage/DEBIAN" "$stage/usr/bin" "$stage/usr/share/applications" "$app" "$docs" "$icons"
python3 -m zipfile -e "$repo/MrMars-Offline.zip" "$app"
find "$app" -type d -exec chmod 755 {} +
find "$app" -type f -exec chmod 644 {} +
{
    printf '#!/usr/bin/python3\n'
    cat "$repo/scripts/Abrir-curso.py"
} > "$app/Abrir-curso.py"
chmod 755 "$app/Abrir-curso.py"
ln -s ../share/mr-mars-python/Abrir-curso.py "$stage/usr/bin/mr-mars-python"
install -m 644 "$app/LICENSE" "$docs/copyright"
install -m 644 "$repo/mars-192.png" "$icons/mr-mars-python.png"

cat > "$stage/usr/share/applications/mr-mars-python.desktop" <<'EOF'
[Desktop Entry]
Type=Application
Name=Python con Mr.Mars
Comment=Aprende Python 3 con lecciones y ejercicios sin conexión
Exec=mr-mars-python
Icon=mr-mars-python
Terminal=true
Categories=Education;
Keywords=Python;programación;curso;
EOF

cat > "$stage/DEBIAN/control" <<EOF
Package: mr-mars-python
Version: $version
Architecture: all
Maintainer: Mr.Mars <Cosmos2614@users.noreply.github.com>
Section: education
Priority: optional
Depends: python3, xdg-utils
Recommends: firefox-esr | chromium | gnome-www-browser
Installed-Size: $(du -sk "$stage/usr" | cut -f 1)
Homepage: https://cosmos2614.github.io/Mr.Mars-Python/
Description: Curso de Python 3 en español para estudiar sin conexión
 Incluye lecciones, el libro Python para todos, ejercicios y una consola
 de Python en el navegador. El lanzador abre el curso en el navegador
 predeterminado desde un servidor local.
EOF

dpkg-deb --root-owner-group -Zgzip --build "$stage" "$output"
