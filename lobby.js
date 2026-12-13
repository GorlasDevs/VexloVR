// ------- lobby -------

const MAX_PLAYERS = 20;                       // in one room
const PUBLIC_ROOMS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'];
const NAME_RE = /^[A-Z0-9]{3,12}$/;
const RESERVED = new Set(['VEXLO', 'ADMIN', 'MOD', 'MODERATOR', 'OWNER', 'STAFF', 'SYSTEM', 'GUEST', 'FUCK', 'VEXL0', 'M0D', 'M0DERATOR', '0WNER', 'NIGGER', 'NIGGA', 'N1GGA', 'N1GG4', 'NIGG4', 'N1664', 'NIG6A, 'NECKHURT',]);
