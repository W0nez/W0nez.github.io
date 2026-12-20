import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'public' / 'data' / 'steam.json'
API = 'https://api.steampowered.com'
KEY = os.environ.get('STEAM_API_KEY', '').strip()
VANITY = 'Wonex2249'


def api(path, params):
    params = dict(params)
    params['key'] = KEY
    url = f"{API}/{path}/?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'W0nez-personal-site/1.0'})
    with urllib.request.urlopen(req, timeout=25) as response:
        return json.loads(response.read().decode('utf-8'))


def save(data):
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def main():
    if not KEY:
        raise SystemExit('STEAM_API_KEY is not set')

    resolved = api('ISteamUser/ResolveVanityURL/v1', {'vanityurl': VANITY})
    result = resolved.get('response', {})
    if result.get('success') != 1 or not result.get('steamid'):
        raise SystemExit('Could not resolve Steam vanity profile: ' + json.dumps(result))
    steam_id = result['steamid']

    summary = api('ISteamUser/GetPlayerSummaries/v2', {'steamids': steam_id})
    players = summary.get('response', {}).get('players', [])
    if not players:
        raise SystemExit('Steam did not return player summary')
    player = players[0]

    recent_response = api('IPlayerService/GetRecentlyPlayedGames/v1', {'steamid': steam_id, 'count': 10})
    recent = recent_response.get('response', {}).get('games', [])

    state_names = {
        0: 'Не в сети', 1: 'В сети', 2: 'Занят', 3: 'Нет на месте',
        4: 'Спит', 5: 'Хочет обменяться', 6: 'Хочет играть'
    }
    current_game = player.get('gameextrainfo')
    data = {
        'steam_id': steam_id,
        'profile_url': player.get('profileurl', 'https://steamcommunity.com/id/Wonex2249/'),
        'personaname': player.get('personaname', 'Wonex2249'),
        'avatar': player.get('avatarfull') or player.get('avatar'),
        'personastate': player.get('personastate', 0),
        'status': state_names.get(player.get('personastate', 0), 'Неизвестно'),
        'current_game': current_game,
        'recently_played': [
            {
                'appid': game.get('appid'),
                'name': game.get('name', 'Неизвестная игра'),
                'playtime_2weeks': game.get('playtime_2weeks', 0),
                'playtime_forever': game.get('playtime_forever', 0),
                'icon': (f"https://media.steampowered.com/steamcommunity/public/images/apps/{game.get('appid')}/{game.get('img_icon_url')}.jpg" if game.get('appid') and game.get('img_icon_url') else None),
                'url': f"https://store.steampowered.com/app/{game.get('appid')}/" if game.get('appid') else 'https://store.steampowered.com/'
            }
            for game in recent
        ],
        'updated_at': datetime.now(timezone.utc).isoformat(),
        'error': None
    }
    stable_keys = ('steam_id', 'profile_url', 'personaname', 'avatar', 'personastate', 'status', 'current_game', 'recently_played')
    try:
        previous = json.loads(DATA.read_text(encoding='utf-8'))
    except (OSError, json.JSONDecodeError):
        previous = {}
    if any(previous.get(key) != data.get(key) for key in stable_keys):
        save(data)
    elif not DATA.exists():
        save(data)


if __name__ == '__main__':
    main()
