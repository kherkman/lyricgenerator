
/**
 * =====================================================================
 * SYNTHWAVE VOCABULARY, CADENCE & ENGLISH SPELL/PREPOSITION ENGINE
 * =====================================================================
 * Standalone IIFE module — works offline with file:// URLs (no server needed).
 * Exposes:
 *  - window.SYNTH_WORDS
 *  - window.SynthCadenceEngine
 *  - window.SynthSpellEngine
 */
(function(global) {
    'use strict';

    const VOCABULARY = [
        /* =============================================================
           1. NOUNS (Substantives, Outrun, Cyberpunk & Audio Imagery)
           ============================================================= */
        // /aɪt/ & /aɪts/ family
        { word: "night", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "light", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "lights", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/aɪts/" },
        { word: "sight", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "flight", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "height", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "midnight", pos: "noun", type: "2-syll, stress-final", rhythm: "♩ ♩–", rime: "/aɪt/" },
        { word: "twilight", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "starlight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "moonlight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "sunlight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "daylight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "ultralight", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♪", rime: "/aɪt/" },
        { word: "streetlights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "headlights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "taillights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "headlight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "taillight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "streetlight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "skylight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "skylights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "satellite", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/aɪt/" },
        { word: "megabyte", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♪", rime: "/aɪt/" },
        { word: "gigabyte", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♪", rime: "/aɪt/" },

        // /eɪz/ family
        { word: "haze", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "days", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "rays", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "ray", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪ/" },
        { word: "phase", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "maze", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "blaze", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },

        // /eɪd/ & /ɑːd/ family
        { word: "arcade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪd/" },
        { word: "parade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪd/" },
        { word: "shade", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪd/" },
        { word: "blade", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪd/" },
        { word: "cascade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪd/" },
        { word: "renegade", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/eɪd/" },
        { word: "facade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɑːd/" },

        // /oʊm/ family
        { word: "chrome", pos: "noun", type: "mono, concrete", rhythm: "♩ / ♩–", rime: "/oʊm/" },
        { word: "home", pos: "noun", type: "mono, content", rhythm: "♩ / ♩–", rime: "/oʊm/" },
        { word: "dome", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/oʊm/" },
        { word: "foam", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/oʊm/" },
        { word: "monochrome", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/oʊm/" },
        { word: "velodrome", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/oʊm/" },

        // /æs/ & /æst/ family
        { word: "glass", pos: "noun", type: "mono, concrete", rhythm: "♩ / ♩–", rime: "/æs/" },
        { word: "pass", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æs/" },
        { word: "overpass", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/æs/" },
        { word: "underpass", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/æs/" },

        // /eɪn/ & /eɪnz/ family
        { word: "rain", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "rains", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/eɪnz/" },
        { word: "lane", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "vein", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "veins", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/eɪnz/" },
        { word: "chain", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "plane", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "pain", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪn/" },
        { word: "drain", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },

        // /aɪn/ & /aɪnz/ family
        { word: "line", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪn/" },
        { word: "lines", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/aɪnz/" },
        { word: "coastline", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪn/" },
        { word: "skyline", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪn/" },
        { word: "borderline", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/aɪn/" },
        { word: "bassline", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪn/" },
        { word: "sign", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪn/" },
        { word: "signs", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/aɪnz/" },
        { word: "design", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪn/" },

        // /iːm/ & /iːmz/ family
        { word: "dream", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "dreams", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːmz/" },
        { word: "beam", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "beams", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːmz/" },
        { word: "stream", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "streams", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːmz/" },
        { word: "gleam", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "gleams", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːmz/" },
        { word: "scream", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "screams", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːmz/" },
        { word: "steam", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iːm/" },
        { word: "laserbeam", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/iːm/" },

        // /iːt/ family
        { word: "street", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },
        { word: "beat", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },
        { word: "backbeat", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/iːt/" },
        { word: "downbeat", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/iːt/" },
        { word: "heat", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },
        { word: "feet", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/iːt/" },
        { word: "concrete", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːt/" },
        { word: "heartbeat", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/iːt/" },

        // /ɜːrn/ family
        { word: "burn", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "turn", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɜːrn/" },

        // /aɪv/ & /aɪvər/ family
        { word: "drive", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/aɪv/" },
        { word: "nightdrive", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪv/" },
        { word: "hyperdrive", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/aɪv/" },
        { word: "overdrive", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/aɪv/" },
        { word: "driver", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪvər/" },
        { word: "drivers", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aɪvərz/" },
        { word: "rider", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪdər/" },
        { word: "cruiser", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/uːzər/" },
        { word: "racer", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪsər/" },
        { word: "drifter", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪftər/" },

        // /ɛt/ family
        { word: "silhouette", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛt/" },
        { word: "cassette", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛt/" },
        { word: "reset", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛt/" },
        { word: "sunset", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛt/" },

        // /eɪs/ family
        { word: "space", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪs/" },
        { word: "face", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪs/" },
        { word: "place", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪs/" },
        { word: "traces", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪsɪz/" },

        // /eɪm/ family
        { word: "name", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪm/" },
        { word: "flame", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪm/" },
        { word: "frame", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪm/" },
        { word: "mainframe", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/eɪm/" },
        { word: "shame", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪm/" },
        { word: "fame", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪm/" },
        { word: "game", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪm/" },

        // /eɪt/ family
        { word: "fate", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪt/" },
        { word: "slate", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪt/" },
        { word: "gate", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪt/" },
        { word: "interstate", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/eɪt/" },

        // /eɪ/ family
        { word: "day", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪ/" },
        { word: "bay", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪ/" },
        { word: "way", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪ/" },
        { word: "highway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪweɪ/" },
        { word: "highways", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪweɪz/" },
        { word: "freeway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːweɪ/" },
        { word: "runway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌnweɪ/" },
        { word: "roadway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊdweɪ/" },
        { word: "expressway", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛsweɪ/" },
        { word: "skyway", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪweɪ/" },
        { word: "parkway", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/ɑːrkweɪ/" },
        { word: "motorway", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♪", rime: "/eɪ/" },
        { word: "boulevard", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɑːrd/" },
        { word: "boulevards", pos: "noun", type: "3-syll, plural", rhythm: "♩ ♪ ♪", rime: "/ɑːrdz/" },

        // /ɛər/ family
        { word: "air", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɛər/" },
        { word: "care", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɛər/" },
        { word: "glare", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɛər/" },
        { word: "flare", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɛər/" },

        // /ɪər/ family
        { word: "ear", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɪər/" },
        { word: "gear", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɪər/" },
        { word: "fear", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɪər/" },

        // /uːm/ & /uːn/ family
        { word: "room", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/uːm/" },
        { word: "gloom", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uːm/" },
        { word: "boom", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uːm/" },
        { word: "showroom", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/uːm/" },
        { word: "moon", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/uːn/" },
        { word: "tune", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uːn/" },
        { word: "noon", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uːn/" },
        { word: "june", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uːn/" },

        // /ɔːr/ & /ɔːrm/ & /ɔːl/ family
        { word: "floor", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɔːr/" },
        { word: "door", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɔːr/" },
        { word: "roar", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɔːr/" },
        { word: "storm", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɔːrm/" },
        { word: "form", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɔːrm/" },
        { word: "waveform", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/ɔːrm/" },
        { word: "waveforms", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♩–", rime: "/ɔːrmz/" },
        { word: "wall", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/ɔːl/" },
        { word: "nightfall", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/ɔːl/" },

        // /iː/, /iːl/ & /iːn/ family
        { word: "sea", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iː/" },
        { word: "steel", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iːl/" },
        { word: "wheel", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iːl/" },
        { word: "wheels", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːlz/" },
        { word: "reel", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iːl/" },
        { word: "windshield", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/iːld/" },
        { word: "screen", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/iːn/" },
        { word: "scene", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːn/" },
        { word: "machine", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/iːn/" },

        // /oʊn/, /oʊd/, /oʊ/ & /oʊz/ family
        { word: "stone", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/oʊn/" },
        { word: "tone", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊn/" },
        { word: "dialtone", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/oʊn/" },
        { word: "ozone", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/oʊn/" },
        { word: "code", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊd/" },
        { word: "road", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/oʊd/" },
        { word: "load", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊd/" },
        { word: "mode", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊd/" },
        { word: "overload", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/oʊd/" },
        { word: "glow", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊ/" },
        { word: "afterglow", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/oʊ/" },
        { word: "stereo", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/oʊ/" },
        { word: "radio", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/eɪdioʊ/" },
        { word: "studio", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/uːdioʊ/" },
        { word: "retro", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛtroʊ/" },
        { word: "echo", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛkoʊ/" },
        { word: "echoes", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɛkoʊz/" },
        { word: "shadows", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ædoʊz/" },
        { word: "shadow", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ædoʊ/" },

        // /aɪ/, /aɪz/, /aɪl/, /aɪm/ family
        { word: "sky", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/aɪ/" },
        { word: "lullaby", pos: "noun", type: "3-syll, stress-final", rhythm: "♩ ♪ ♩–", rime: "/aɪ/" },
        { word: "goodbye", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪ/" },
        { word: "sigh", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪ/" },
        { word: "skies", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/aɪz/" },
        { word: "sunrise", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪz/" },
        { word: "mile", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪl/" },
        { word: "miles", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/aɪlz/" },
        { word: "styles", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/aɪlz/" },
        { word: "spiral", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪrəl/" },
        { word: "time", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪm/" },
        { word: "rhyme", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪm/" },
        { word: "chime", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪm/" },

        // /ɑːrk/, /ɑːrz/, /æk/, /ʌm/, /ɒp/, /uː/ family
        { word: "spark", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "sparks", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/ɑːrks/" },
        { word: "dark", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "mark", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "park", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "arc", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "stars", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɑːrz/" },
        { word: "cars", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɑːrz/" },
        { word: "car", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɑːr/" },
        { word: "bars", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɑːrz/" },
        { word: "mars", pos: "noun", type: "mono, proper", rhythm: "♩–", rime: "/ɑːrz/" },
        { word: "track", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æk/" },
        { word: "stack", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æk/" },
        { word: "crack", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æk/" },
        { word: "hum", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ʌm/" },
        { word: "drum", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌm/" },
        { word: "stop", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɒp/" },
        { word: "view", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/uː/" },
        { word: "rearview", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/uː/" },
        { word: "rendezvous", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♩–", rime: "/uː/" },

        // Hardware, Synthwave, Cosmic & City Nouns
        { word: "grid", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪd/" },
        { word: "laser", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪzər/" },
        { word: "lasers", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪzərz/" },
        { word: "radar", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪdɑːr/" },
        { word: "sonar", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊnɑːr/" },
        { word: "neon", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːɒn/" },
        { word: "memory", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/əri/" },
        { word: "memories", pos: "noun", type: "3-syll, plural", rhythm: "♩ ♪ ♪", rime: "/əriz/" },
        { word: "horizon", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/aɪzən/" },
        { word: "electric", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛktrɪk/" },
        { word: "sound", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "ground", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "countdown", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aʊn/" },
        { word: "wire", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪər/" },
        { word: "wires", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aɪərz/" },
        { word: "fire", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪər/" },
        { word: "spire", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/aɪər/" },
        { word: "tires", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aɪərz/" },
        { word: "desire", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪər/" },
        { word: "engine", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛndʒɪn/" },
        { word: "engines", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɛndʒɪnz/" },
        { word: "turbo", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrboʊ/" },
        { word: "turbos", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɜːrboʊz/" },
        { word: "turbochargers", pos: "noun", type: "4-syll, compound", rhythm: "♩ ♪ ♪ ♪", rime: "/ɑːrdʒərz/" },
        { word: "motor", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊtər/" },
        { word: "motors", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/oʊtərz/" },
        { word: "chassis", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æsi/" },
        { word: "circuit", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrkɪt/" },
        { word: "circuits", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɜːrkɪts/" },
        { word: "circuitry", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪtri/" },
        { word: "speedometer", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɒmɪtər/" },
        { word: "tachometer", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɒmɪtər/" },
        { word: "dashboard", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æʃbɔːrd/" },
        { word: "matrix", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪtrɪks/" },
        { word: "pixel", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪksəl/" },
        { word: "vector", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛktər/" },
        { word: "signal", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪɡnəl/" },
        { word: "signals", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɪɡnəlz/" },
        { word: "static", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ætɪk/" },
        { word: "pulse", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ʌls/" },
        { word: "pulses", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ʌlsɪz/" },
        { word: "heart", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɑːrt/" },
        { word: "hearts", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/ɑːrts/" },
        { word: "city", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪti/" },
        { word: "cityscape", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/eɪp/" },
        { word: "nightscape", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/eɪp/" },
        { word: "asphalt", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æsfɔːlt/" },
        { word: "blacktop", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/ɒp/" },
        { word: "glitch", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɪtʃ/" },
        { word: "dial", pos: "noun", type: "mono / 2-syll", rhythm: "♩", rime: "/aɪəl/" },
        { word: "dial-up", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/ʌp/" },
        { word: "needle", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːdəl/" },
        { word: "needles", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/iːdəlz/" },
        { word: "mirror", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪrər/" },
        { word: "mirrors", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɪrərz/" },
        { word: "stranger", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪndʒər/" },
        { word: "strangers", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪndʒərz/" },
        { word: "danger", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪndʒər/" },
        { word: "ghost", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "coast", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "post", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "mist", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪst/" },
        { word: "wrist", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪst/" },
        { word: "list", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɪst/" },
        { word: "fog", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɒɡ/" },
        { word: "smoke", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/oʊk/" },
        { word: "frost", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɒst/" },
        { word: "ice", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/aɪs/" },
        { word: "void", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɔɪd/" },
        { word: "android", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔɪd/" },
        { word: "mesh", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɛʃ/" },
        { word: "tape", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪp/" },
        { word: "film", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪlm/" },
        { word: "brake", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/eɪk/" },
        { word: "clutch", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌtʃ/" },
        { word: "speed", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːd/" },
        { word: "lightspeed", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/iːd/" },
        { word: "world", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɜːrld/" },
        { word: "town", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/aʊn/" },
        { word: "dawn's", pos: "noun", type: "mono, possessive", rhythm: "♩", rime: "/ɔːnz/" },
        { word: "dawn", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɔːn/" },
        { word: "breath", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɛθ/" },
        { word: "death", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɛθ/" },
        { word: "grief", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːf/" },
        { word: "motif", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/iːf/" },
        { word: "click", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɪk/" },
        { word: "wick", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪk/" },
        { word: "end", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɛnd/" },
        { word: "story", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːri/" },
        { word: "glory", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːri/" },
        { word: "phantom", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æntəm/" },
        { word: "phantoms", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/æntəmz/" },
        { word: "specter", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛktər/" },
        { word: "monitor", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪtər/" },
        { word: "phosphor", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒsfər/" },
        { word: "copper", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒpər/" },
        { word: "chords", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɔːrdz/" },
        { word: "graphics", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/æfɪks/" },
        { word: "processor", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɛsər/" },
        { word: "silicon", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪkɒn/" },
        { word: "valley", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æli/" },
        { word: "alley", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æli/" },
        { word: "synthesizers", pos: "noun", type: "4-syll, plural", rhythm: "♩ ♪ ♪ ♪", rime: "/aɪzərz/" },
        { word: "synth", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪnθ/" },
        { word: "synthwave", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/eɪv/" },
        { word: "retrowave", pos: "noun", type: "3-syll, compound", rhythm: "♩ ♪ ♩–", rime: "/eɪv/" },
        { word: "outrun", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/ʌn/" },
        { word: "discharge", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrdʒ/" },
        { word: "thunder", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌndər/" },
        { word: "morning", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrnɪŋ/" },
        { word: "summer", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌmər/" },
        { word: "leader", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːdər/" },
        { word: "rhythm", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪðəm/" },
        { word: "hundred", pos: "noun", type: "2-syll, number", rhythm: "♩ ♪", rime: "/ʌndrəd/" },
        { word: "reflections", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛkʃənz/" },
        { word: "telemetry", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɛmɪtri/" },
        { word: "coordinates", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɪnəts/" },
        { word: "frequency", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ənsi/" },
        { word: "frequencies", pos: "noun", type: "3-syll, plural", rhythm: "♩ ♪ ♪", rime: "/ənsiz/" },
        { word: "velocity", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɒsɪti/" },
        { word: "velocities", pos: "noun", type: "4-syll, plural", rhythm: "♪ ♩ ♪ ♪", rime: "/ɒsɪtiz/" },
        { word: "trajectories", pos: "noun", type: "4-syll, plural", rhythm: "♪ ♩ ♪ ♪", rime: "/ɛktəriz/" },
        { word: "harmonics", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɒnɪks/" },
        { word: "harmony", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɑːrməni/" },
        { word: "melody", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɛlədi/" },
        { word: "arpeggiator", pos: "noun", type: "5-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪ ♪", rime: "/eɪtər/" },
        { word: "arpeggio", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/oʊ/" },
        { word: "oscillator", pos: "noun", type: "4-syll, stress-initial", rhythm: "♩ ♪ ♪ ♪", rime: "/eɪtər/" },
        { word: "oscillators", pos: "noun", type: "4-syll, plural", rhythm: "♩ ♪ ♪ ♪", rime: "/eɪtərz/" },
        { word: "sequencer", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ənsər/" },
        { word: "vocoder", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/oʊdər/" },
        { word: "saturation", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/eɪʃən/" },
        { word: "distortion", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɔːrʃən/" },
        { word: "station", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪʃən/" },
        { word: "hesitation", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/eɪʃən/" },
        { word: "intuition", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/ɪʃən/" },
        { word: "mission", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪʃən/" },
        { word: "ignition", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɪʃən/" },
        { word: "transmission", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɪʃən/" },
        { word: "vision", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪʃən/" },
        { word: "illusion", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/uːʒən/" },
        { word: "illusions", pos: "noun", type: "3-syll, plural", rhythm: "♪ ♩ ♪", rime: "/uːʒənz/" },
        { word: "obsession", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛʃən/" },
        { word: "octane", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒkteɪn/" },
        { word: "county", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aʊnti/" },
        { word: "mercury", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɜːrkjʊri/" },
        { word: "hood", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʊd/" },
        { word: "pistons", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɪstənz/" },
        { word: "tunnels", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ʌnəlz/" },
        { word: "tailpipes", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪlpaɪps/" },
        { word: "leather", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛðər/" },
        { word: "gloves", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/ʌvz/" },
        { word: "exit", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛksɪt/" },
        { word: "wipers", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aɪpərz/" },
        { word: "storefronts", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɔːrfrʌnts/" },
        { word: "quarter", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrtər/" },
        { word: "tokens", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/oʊkənz/" },
        { word: "letters", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɛtərz/" },
        { word: "raindrops", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪndrɒps/" },
        { word: "rooftops", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/uːftɒps/" },
        { word: "rooftop", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/ɒp/" },
        { word: "puddle", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌdəl/" },
        { word: "subway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌbweɪ/" },
        { word: "rumble", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌmbəl/" },
        { word: "grates", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/eɪts/" },
        { word: "hologram", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɒɡræm/" },
        { word: "holograms", pos: "noun", type: "3-syll, plural", rhythm: "♩ ♪ ♪", rime: "/ɒɡræmz/" },
        { word: "sirens", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aɪrənz/" },
        { word: "harbor", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrbər/" },
        { word: "rust", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌst/" },
        { word: "dust", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌst/" },
        { word: "gust", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌst/" },
        { word: "crust", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ʌst/" },
        { word: "ash", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æʃ/" },
        { word: "ember", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛmbər/" },
        { word: "cathode", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æθoʊd/" },
        { word: "tube", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/uːb/" },
        { word: "voltage", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊltɪdʒ/" },
        { word: "binary", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/aɪnəri/" },
        { word: "equalizer", pos: "noun", type: "4-syll, stress-initial", rhythm: "♩ ♪ ♪ ♪", rime: "/aɪzər/" },
        { word: "reverb", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːvɜːrb/" },
        { word: "pedals", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɛdəlz/" },
        { word: "deck", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɛk/" },
        { word: "hours", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/aʊərz/" },
        { word: "keyboard", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/ɔːrd/" },
        { word: "keys", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/iːz/" },
        { word: "boards", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɔːrdz/" },
        { word: "terminal", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɜːrmɪnəl/" },
        { word: "cursor", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrsər/" },
        { word: "packets", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ækɪts/" },
        { word: "comet", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒmɪt/" },
        { word: "comets", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɒmɪts/" },
        { word: "streaks", pos: "noun", type: "mono, plural", rhythm: "♩", rime: "/iːks/" },
        { word: "planet", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ænɪt/" },
        { word: "nebula", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɛbjʊlə/" },
        { word: "colors", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ʌlərz/" },
        { word: "fever", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːvər/" },
        { word: "yesterday", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/eɪ/" },
        { word: "legend", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛdʒənd/" },
        { word: "magic", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ædʒɪk/" },
        { word: "darkness", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrknəs/" },
        { word: "galaxies", pos: "noun", type: "3-syll, plural", rhythm: "♩ ♪ ♪", rime: "/æləksiz/" },
        { word: "galaxy", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/æləksi/" },
        { word: "sub-bass", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/eɪs/" },
        { word: "wind", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪnd/" },
        { word: "faders", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪdərz/" },
        { word: "chorus", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrəs/" },
        { word: "system", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪstəm/" },
        { word: "bubble", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌbəl/" },
        { word: "edge", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɛdʒ/" },
        { word: "eclipse", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɪps/" },
        { word: "filter", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪltər/" },
        { word: "water", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːtər/" },
        { word: "blur", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɜːr/" },
        { word: "mirage", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɑːʒ/" },
        { word: "gauges", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/eɪdʒɪz/" },
        { word: "fragments", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/æɡmənts/" },
        { word: "turbulence", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɜːrbjʊləns/" },
        { word: "silence", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪləns/" },
        { word: "moments", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/oʊmənts/" },
        { word: "clock", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɒk/" },
        { word: "curtains", pos: "noun", type: "2-syll, plural", rhythm: "♩ ♪", rime: "/ɜːrtənz/" },
        { word: "tail", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪl/" },
        { word: "hill", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪl/" },
        { word: "vinyl", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪnəl/" },
        { word: "cable", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪbəl/" },
        { word: "cosmos", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒzmɒs/" },
        { word: "infinity", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɪnɪti/" },
        { word: "eternity", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɜːrnɪti/" },
        { word: "aurora", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɔːrə/" },
        { word: "vortex", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrtɛks/" },
        { word: "prism", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪzəm/" },
        { word: "labyrinth", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/æbərɪnθ/" },
        { word: "cyborg", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪbɔːrɡ/" },
        { word: "modem", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊdəm/" },
        { word: "beacon", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːkən/" },
        { word: "anthem", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ænθəm/" },
        { word: "odyssey", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɒdəsi/" },
        { word: "paradise", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/aɪs/" },
        { word: "oblivion", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɪviən/" },
        { word: "palms", pos: "noun", type: "mono, plural", rhythm: "♩–", rime: "/ɑːmz/" },
        { word: "motel", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛl/" },
        { word: "C-R-T", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/siː ɑːr tiː/" },
        { word: "CRT", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/siː ɑːr tiː/" },
        { word: "F-M", pos: "noun", type: "letter runs", rhythm: "♪ ♩", rime: "/ɛf ɛm/" },
        { word: "FM", pos: "noun", type: "letter runs", rhythm: "♪ ♩", rime: "/ɛf ɛm/" },
        { word: "B-P-M", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/biː piː ɛm/" },
        { word: "BPM", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/biː piː ɛm/" },
        { word: "V-H-S", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/viː eɪtʃ ɛs/" },
        { word: "VHS", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/viː eɪtʃ ɛs/" },

        /* =============================================================
           2. VERBS (Driving Kinetics, State, Past & Participles)
           ============================================================= */
        { word: "bleed", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːd/" },
        { word: "speed", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːd/" },
        { word: "drive", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪv/" },
        { word: "burn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "burns", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɜːrnz/" },
        { word: "turn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "turns", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɜːrnz/" },
        { word: "yearn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "learn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "glow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "glows", pos: "verb", type: "mono, 3sg", rhythm: "♩–", rime: "/oʊz/" },
        { word: "flow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "slow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "throw", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "grows", pos: "verb", type: "mono, 3sg", rhythm: "♩–", rime: "/oʊz/" },
        { word: "go", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/oʊ/" },
        { word: "race", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "chase", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "trace", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "run", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌn/" },
        { word: "spin", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪn/" },
        { word: "drift", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪft/" },
        { word: "shift", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪft/" },
        { word: "lift", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪft/" },
        { word: "break", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪk/" },
        { word: "wake", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪk/" },
        { word: "take", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪk/" },
        { word: "makes", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/eɪks/" },
        { word: "shakes", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/eɪks/" },
        { word: "glide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "slide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "ride", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "hide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "cruise", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/uːz/" },
        { word: "shine", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/aɪn/" },
        { word: "fade", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/eɪd/" },
        { word: "played", pos: "verb", type: "mono, past", rhythm: "♩–", rime: "/eɪd/" },
        { word: "gone", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/ɔːn/" },
        { word: "lost", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/ɒst/" },
        { word: "fall", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɔːl/" },
        { word: "call", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɔːl/" },
        { word: "hold", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊld/" },
        { word: "told", pos: "verb", type: "mono, past", rhythm: "♩–", rime: "/oʊld/" },
        { word: "held", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/ɛld/" },
        { word: "left", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/ɛft/" },
        { word: "cut", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌt/" },
        { word: "cuts", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ʌts/" },
        { word: "shut", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌt/" },
        { word: "sweeps", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/iːps/" },
        { word: "keep", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/iːp/" },
        { word: "numb", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌm/" },
        { word: "come", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌm/" },
        { word: "let", pos: "verb", type: "mono, action", rhythm: "♪", rime: "/ɛt/" },
        { word: "set", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɛt/" },
        { word: "own", pos: "verb", type: "mono, state", rhythm: "♩", rime: "/oʊn/" },
        { word: "tear", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɛər/" },
        { word: "look", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʊk/" },
        { word: "live", pos: "verb", type: "mono, state", rhythm: "♩", rime: "/ɪv/" },
        { word: "climb", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/aɪm/" },
        { word: "pounds", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/aʊndz/" },
        { word: "found", pos: "verb", type: "mono, past", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "dies", pos: "verb", type: "mono, 3sg", rhythm: "♩–", rime: "/aɪz/" },
        { word: "die", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/aɪ/" },
        { word: "fly", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/aɪ/" },
        { word: "fry", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/aɪ/" },
        { word: "drop", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɒp/" },
        { word: "stops", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɒps/" },
        { word: "breathe", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːð/" },
        { word: "slip", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪp/" },
        { word: "kill", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪl/" },
        { word: "steer", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/ɪər/" },
        { word: "clears", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɪərz/" },
        { word: "fills", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɪlz/" },
        { word: "hear", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪər/" },
        { word: "leaves", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/iːvz/" },
        { word: "leave", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːv/" },
        { word: "mapped", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/æpt/" },
        { word: "locked", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/ɒkt/" },
        { word: "caught", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/ɔːt/" },
        { word: "drowned", pos: "verb", type: "mono, past", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "fueled", pos: "verb", type: "mono, past", rhythm: "♩", rime: "/uːld/" },
        { word: "cross", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɒs/" },
        { word: "tell", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɛl/" },
        { word: "find", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪnd/" },
        { word: "touch", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌtʃ/" },
        { word: "raise", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/eɪz/" },
        { word: "say", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪ/" },
        { word: "watch", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɒtʃ/" },
        { word: "start", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɑːrt/" },
        { word: "starts", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɑːrts/" },
        { word: "clicks", pos: "verb", type: "mono, 3sg", rhythm: "♩", rime: "/ɪks/" },
        { word: "roam", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/oʊm/" },
        { word: "bloom", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/uːm/" },
        { word: "zoom", pos: "verb", type: "mono, action", rhythm: "♩–", rime: "/uːm/" },
        { word: "stack", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/æk/" },
        { word: "crack", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/æk/" },
        { word: "be", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iː/" },
        { word: "is", pos: "verb", type: "aux / state", rhythm: "♪", rime: "/ɪz/" },
        { word: "are", pos: "verb", type: "aux / state", rhythm: "♪", rime: "/ɑːr/" },
        { word: "was", pos: "verb", type: "aux / state", rhythm: "♪", rime: "/wʌz/" },
        { word: "were", pos: "verb", type: "aux / state", rhythm: "♪", rime: "/wɜːr/" },
        { word: "see", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iː/" },
        { word: "seem", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːm/" },
        { word: "seems", pos: "verb", type: "mono, 3sg", rhythm: "♩–", rime: "/iːmz/" },
        { word: "feel", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːl/" },
        { word: "heal", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːl/" },
        { word: "can't", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ænt/" },
        { word: "won't", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/oʊnt/" },
        { word: "don't", pos: "verb", type: "aux / modal", rhythm: "♩", rime: "/oʊnt/" },
        { word: "will", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ɪl/" },
        { word: "would", pos: "verb", type: "aux / modal", rhythm: "♪", rime: "/ʊd/" },
        { word: "must", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ʌst/" },

        // 2-Syllable Participial, Infinitive & 3sg Verbs
        { word: "burning", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrnɪŋ/" },
        { word: "turning", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrnɪŋ/" },
        { word: "yearning", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrnɪŋ/" },
        { word: "chasing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪsɪŋ/" },
        { word: "racing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪsɪŋ/" },
        { word: "fading", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪdɪŋ/" },
        { word: "running", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌnɪŋ/" },
        { word: "falling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːlɪŋ/" },
        { word: "calling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːlɪŋ/" },
        { word: "drifting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪftɪŋ/" },
        { word: "shifting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪftɪŋ/" },
        { word: "bleeding", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːdɪŋ/" },
        { word: "speeding", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːdɪŋ/" },
        { word: "driving", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪvɪŋ/" },
        { word: "breathing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːðɪŋ/" },
        { word: "cutting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌtɪŋ/" },
        { word: "screaming", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːmɪŋ/" },
        { word: "dreaming", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːmɪŋ/" },
        { word: "trembling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛmblɪŋ/" },
        { word: "glowing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊɪŋ/" },
        { word: "hunting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌntɪŋ/" },
        { word: "rolling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊlɪŋ/" },
        { word: "passing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æsɪŋ/" },
        { word: "humming", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌmɪŋ/" },
        { word: "coming", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌmɪŋ/" },
        { word: "rising", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪzɪŋ/" },
        { word: "crying", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪɪŋ/" },
        { word: "dying", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪɪŋ/" },
        { word: "flying", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪɪŋ/" },
        { word: "playing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪɪŋ/" },
        { word: "searching", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrtʃɪŋ/" },
        { word: "crossing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒsɪŋ/" },
        { word: "living", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪvɪŋ/" },
        { word: "dancing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ænsɪŋ/" },
        { word: "tracking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ækɪŋ/" },
        { word: "seeking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːkɪŋ/" },
        { word: "roaring", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrɪŋ/" },
        { word: "pouring", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrɪŋ/" },
        { word: "howling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aʊlɪŋ/" },
        { word: "surging", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrdʒɪŋ/" },
        { word: "whining", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪnɪŋ/" },
        { word: "shining", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪnɪŋ/" },
        { word: "climbing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪmɪŋ/" },
        { word: "pounding", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aʊndɪŋ/" },
        { word: "carving", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrvɪŋ/" },
        { word: "sparkling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrklɪŋ/" },
        { word: "stretching", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛtʃɪŋ/" },
        { word: "cruising", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/uːzɪŋ/" },
        { word: "gripping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪpɪŋ/" },
        { word: "sweeping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːpɪŋ/" },
        { word: "keeping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːpɪŋ/" },
        { word: "creeping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːpɪŋ/" },
        { word: "sleeping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːpɪŋ/" },
        { word: "dripping", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪpɪŋ/" },
        { word: "floating", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊtɪŋ/" },
        { word: "wailing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪlɪŋ/" },
        { word: "warming", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrmɪŋ/" },
        { word: "spiking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪkɪŋ/" },
        { word: "spinning", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪnɪŋ/" },
        { word: "pulsing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌlsɪŋ/" },
        { word: "blinking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪŋkɪŋ/" },
        { word: "swirling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrlɪŋ/" },
        { word: "painting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪntɪŋ/" },
        { word: "hitting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪtɪŋ/" },
        { word: "beating", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːtɪŋ/" },
        { word: "shooting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/uːtɪŋ/" },
        { word: "waiting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪtɪŋ/" },
        { word: "marching", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrtʃɪŋ/" },
        { word: "blinding", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪndɪŋ/" },
        { word: "ticking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪkɪŋ/" },
        { word: "cooling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/uːlɪŋ/" },
        { word: "counting", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aʊntɪŋ/" },
        { word: "carrying", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/æriɪŋ/" },
        { word: "settling", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛtlɪŋ/" },
        { word: "looking", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʊkɪŋ/" },
        { word: "buzzing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌzɪŋ/" },
        { word: "washing", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒʃɪŋ/" },
        { word: "washes", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ɒʃɪz/" },
        { word: "whisper", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪspər/" },
        { word: "whispers", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ɪspərz/" },
        { word: "glisten", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪsən/" },
        { word: "clatter", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ætər/" },
        { word: "shatter", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ætər/" },
        { word: "shimmer", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪmər/" },
        { word: "glimmer", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪmər/" },
        { word: "wander", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒndər/" },
        { word: "linger", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪŋɡər/" },
        { word: "follow", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒloʊ/" },
        { word: "swallow", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒloʊ/" },
        { word: "listen", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪsən/" },
        { word: "lengthen", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛŋθən/" },
        { word: "settles", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ɛtəlz/" },
        { word: "stretches", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ɛtʃɪz/" },
        { word: "promised", pos: "verb", type: "2-syll, past", rhythm: "♩ ♪", rime: "/ɒmɪst/" },
        { word: "crackles", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ækəlz/" },
        { word: "flicker", pos: "verb", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪkər/" },
        { word: "flickers", pos: "verb", type: "2-syll, 3sg", rhythm: "♩ ♪", rime: "/ɪkərz/" },
        { word: "vanished", pos: "verb", type: "2-syll, past", rhythm: "♩ ♪", rime: "/ænɪʃt/" },
        { word: "vanishes", pos: "verb", type: "3-syll, 3sg", rhythm: "♩ ♪ ♪", rime: "/ænɪʃɪz/" },

        // 2-Syllable Stress-Final Verbs
        { word: "survive", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪv/" },
        { word: "revive", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪv/" },
        { word: "arrive", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪv/" },
        { word: "rewind", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "unwind", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "ignite", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪt/" },
        { word: "escape", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪp/" },
        { word: "erase", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪs/" },
        { word: "become", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ʌm/" },
        { word: "collide", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪd/" },
        { word: "forget", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ɛt/" },
        { word: "deny", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪ/" },
        { word: "outrun", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ʌn/" },
        { word: "return", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɜːrn/" },
        { word: "explode", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/oʊd/" },
        { word: "transform", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɔːrm/" },
        { word: "belong", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɒŋ/" },
        { word: "betrayed", pos: "verb", type: "2-syll, past", rhythm: "♪ ♩–", rime: "/eɪd/" },
        { word: "repeats", pos: "verb", type: "2-syll, 3sg", rhythm: "♪ ♩", rime: "/iːts/" },
        { word: "remains", pos: "verb", type: "2-syll, 3sg", rhythm: "♪ ♩–", rime: "/eɪnz/" },

        // 3+ Syllable Verbs
        { word: "remember", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛmbər/" },
        { word: "surrender", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛndər/" },
        { word: "abandon", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ændən/" },
        { word: "discover", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ʌvər/" },
        { word: "extinguish", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɪŋɡwɪʃ/" },
        { word: "rewinding", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/aɪndɪŋ/" },
        { word: "unwinding", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/aɪndɪŋ/" },
        { word: "transmitting", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɪtɪŋ/" },
        { word: "dissolving", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɒlvɪŋ/" },
        { word: "reflecting", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛktɪŋ/" },
        { word: "remaining", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/eɪnɪŋ/" },
        { word: "flickering", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ərɪŋ/" },
        { word: "echoing", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/oʊɪŋ/" },
        { word: "following", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/oʊɪŋ/" },
        { word: "vanishing", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪʃɪŋ/" },
        { word: "shimmering", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ərɪŋ/" },
        { word: "orbiting", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪtɪŋ/" },
        { word: "multiply", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/aɪ/" },
        { word: "resonate", pos: "verb", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/eɪt/" },
        { word: "disappear", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɪər/" },
        { word: "reconnect", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛkt/" },
        { word: "disconnect", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛkt/" },
        { word: "accelerate", pos: "verb", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/eɪt/" },
        { word: "illuminate", pos: "verb", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/eɪt/" },
        { word: "overheating", pos: "verb", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/iːtɪŋ/" },

        /* =============================================================
           3. ADJECTIVES (Neon Hues, Cold Textures, & Nostalgia)
           ============================================================= */
        { word: "bright", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪt/" },
        { word: "white", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪt/" },
        { word: "cold", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "old", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "bold", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "gold", pos: "adj", type: "mono", rhythm: "♩–", rime: "/oʊld/" },
        { word: "dark", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "stark", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "sharp", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrp/" },
        { word: "hard", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrd/" },
        { word: "fast", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "past", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "last", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "vast", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "deep", pos: "adj", type: "mono", rhythm: "♩", rime: "/iːp/" },
        { word: "blind", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪnd/" },
        { word: "wild", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪld/" },
        { word: "red", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɛd/" },
        { word: "dead", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɛd/" },
        { word: "blue", pos: "adj", type: "mono", rhythm: "♩", rime: "/uː/" },
        { word: "true", pos: "adj", type: "mono", rhythm: "♩", rime: "/uː/" },
        { word: "pure", pos: "adj", type: "mono", rhythm: "♩", rime: "/jʊər/" },
        { word: "high", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪ/" },
        { word: "twin", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɪn/" },
        { word: "warm", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɔːrm/" },
        { word: "green", pos: "adj", type: "mono", rhythm: "♩", rime: "/iːn/" },
        { word: "black", pos: "adj", type: "mono", rhythm: "♩", rime: "/æk/" },
        { word: "swift", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɪft/" },
        { word: "quick", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɪk/" },
        { word: "hot", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɒt/" },
        { word: "wet", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɛt/" },
        { word: "fierce", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɪərs/" },
        { word: "pale", pos: "adj", type: "mono", rhythm: "♩–", rime: "/eɪl/" },
        { word: "same", pos: "adj", type: "mono", rhythm: "♩", rime: "/eɪm/" },
        { word: "tight", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪt/" },
        { word: "long", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɒŋ/" },
        { word: "loud", pos: "adj", type: "mono", rhythm: "♩", rime: "/aʊd/" },
        { word: "wide", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪd/" },
        { word: "gray", pos: "adj", type: "mono", rhythm: "♩–", rime: "/eɪ/" },
        { word: "real", pos: "adj", type: "mono", rhythm: "♩", rime: "/iːl/" },
        { word: "grand", pos: "adj", type: "mono", rhythm: "♩", rime: "/ænd/" },
        { word: "prime", pos: "adj", type: "mono", rhythm: "♩–", rime: "/aɪm/" },

        // 2-Syllable Stress-Initial Adjectives
        { word: "lonely", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊnli/" },
        { word: "distant", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪstənt/" },
        { word: "endless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛndləs/" },
        { word: "static", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ætɪk/" },
        { word: "broken", pos: "adj", type: "participial adj", rhythm: "♩ ♪", rime: "/oʊkən/" },
        { word: "frozen", pos: "adj", type: "participial adj", rhythm: "♩ ♪", rime: "/oʊzən/" },
        { word: "hollow", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒloʊ/" },
        { word: "silent", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪlənt/" },
        { word: "violet", pos: "adj", type: "2-syll / 3-syll", rhythm: "♩ ♪", rime: "/aɪələt/" },
        { word: "crimson", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪmzən/" },
        { word: "scarlet", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɑːrlət/" },
        { word: "cobalt", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊbɒlt/" },
        { word: "golden", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊldən/" },
        { word: "silver", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪlvər/" },
        { word: "restless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛstləs/" },
        { word: "timeless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪmləs/" },
        { word: "weightless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪtləs/" },
        { word: "reckless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛkləs/" },
        { word: "shattered", pos: "adj", type: "participial adj", rhythm: "♩ ♪", rime: "/ætərd/" },
        { word: "darkened", pos: "adj", type: "participial adj", rhythm: "♩ ♪", rime: "/ɑːrkənd/" },
        { word: "tangled", pos: "adj", type: "participial adj", rhythm: "♩ ♪", rime: "/æŋɡəld/" },
        { word: "empty", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛmpti/" },
        { word: "coastal", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊstəl/" },
        { word: "misty", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪsti/" },
        { word: "purple", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrpəl/" },
        { word: "amber", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æmbər/" },
        { word: "orange", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒrɪndʒ/" },
        { word: "velvet", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛlvɪt/" },
        { word: "crystal", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪstəl/" },
        { word: "heavy", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛvi/" },
        { word: "cyan", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪən/" },
        { word: "cosmic", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒzmɪk/" },
        { word: "sonic", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒnɪk/" },
        { word: "open", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊpən/" },
        { word: "single", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪŋɡəl/" },
        { word: "mortal", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɔːrtəl/" },
        { word: "secret", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːkrət/" },
        { word: "quiet", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪət/" },
        { word: "gentle", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛntəl/" },
        { word: "final", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪnəl/" },
        { word: "higher", pos: "adj", type: "2-syll, comparative", rhythm: "♩ ♪", rime: "/aɪər/" },
        { word: "faster", pos: "adj", type: "2-syll, comparative", rhythm: "♩ ♪", rime: "/æstər/" },
        { word: "clearer", pos: "adj", type: "2-syll, comparative", rhythm: "♩ ♪", rime: "/ɪərər/" },
        { word: "brighter", pos: "adj", type: "2-syll, comparative", rhythm: "♩ ♪", rime: "/aɪtər/" },
        { word: "harder", pos: "adj", type: "2-syll, comparative", rhythm: "♩ ♪", rime: "/ɑːrdər/" },
        { word: "zero", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪəroʊ/" },
        { word: "high-score", pos: "adj", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/ɔːr/" },
        { word: "neon-lit", pos: "adj", type: "3-syll, compound", rhythm: "♩ ♪ ♩", rime: "/ɪt/" },

        // 2-Syllable Stress-Final Adjectives
        { word: "alone", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/oʊn/" },
        { word: "alive", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/aɪv/" },
        { word: "unknown", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/oʊn/" },
        { word: "astray", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪ/" },
        { word: "afraid", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪd/" },
        { word: "unsaid", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛd/" },
        { word: "awake", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪk/" },
        { word: "alight", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪt/" },
        { word: "sublime", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪm/" },

        // 3+ Syllable Adjectives
        { word: "digital", pos: "adj", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪdʒɪtəl/" },
        { word: "analog", pos: "adj", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ælɒɡ/" },
        { word: "permanent", pos: "adj", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ənənt/" },
        { word: "temporary", pos: "adj", type: "4-syll, stress-initial", rhythm: "♩ ♪ ♪ ♪", rime: "/ɛri/" },
        { word: "synthetic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛtɪk/" },
        { word: "magnetic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛtɪk/" },
        { word: "cybernetic", pos: "adj", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/ɛtɪk/" },
        { word: "electric", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛktrɪk/" },
        { word: "romantic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/æntɪk/" },
        { word: "magenta", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛntə/" },
        { word: "obsidian", pos: "adj", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɪdiən/" },
        { word: "forgotten", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɒtən/" },
        { word: "abandoned", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ændənd/" },
        { word: "unwritten", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɪtən/" },
        { word: "electronic", pos: "adj", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/ɒnɪk/" },
        { word: "holographic", pos: "adj", type: "4-syll, stress-medial", rhythm: "♪ ♪ ♩ ♪", rime: "/æfɪk/" },
        { word: "incomplete", pos: "adj", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩", rime: "/iːt/" },
        { word: "overdue", pos: "adj", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩", rime: "/uː/" },
        { word: "ultraviolet", pos: "adj", type: "5-syll, compound", rhythm: "♪ ♪ ♩ ♪ ♪", rime: "/aɪələt/" },

        /* =============================================================
           4. ADVERBS (Cadence Modifiers & Rhythmic Pickups)
           ============================================================= */
        { word: "too", pos: "adv", type: "mono", rhythm: "♪ / ♩", rime: "/uː/" },
        { word: "just", pos: "adv", type: "mono", rhythm: "♪ / ♩", rime: "/ʌst/" },
        { word: "far", pos: "adv", type: "mono", rhythm: "♩", rime: "/ɑːr/" },
        { word: "back", pos: "adv", type: "mono", rhythm: "♩", rime: "/æk/" },
        { word: "now", pos: "adv", type: "mono", rhythm: "♩", rime: "/aʊ/" },
        { word: "then", pos: "adv", type: "mono", rhythm: "♪", rime: "/ɛn/" },
        { word: "still", pos: "adv", type: "mono", rhythm: "♪ / ♩", rime: "/ɪl/" },
        { word: "here", pos: "adv", type: "mono", rhythm: "♩", rime: "/ɪər/" },
        { word: "there", pos: "adv", type: "mono", rhythm: "♩", rime: "/ɛər/" },
        { word: "once", pos: "adv", type: "mono", rhythm: "♩", rime: "/ʌns/" },
        { word: "never", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛvər/" },
        { word: "ever", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛvər/" },
        { word: "only", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊnli/" },
        { word: "nowhere", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛər/" },
        { word: "slowly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊli/" },
        { word: "blindly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪndli/" },
        { word: "wildly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪldli/" },
        { word: "softly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒftli/" },
        { word: "quickly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪkli/" },
        { word: "slightly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪtli/" },
        { word: "barely", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛərli/" },
        { word: "gently", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛntli/" },
        { word: "solo", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊloʊ/" },
        { word: "very", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛri/" },
        { word: "upward", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌpwərd/" },
        { word: "backward", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ækwərd/" },
        { word: "away", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪ/" },
        { word: "again", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ɛn/" },
        { word: "tonight", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪt/" },
        { word: "ahead", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ɛd/" },
        { word: "below", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/oʊ/" },
        { word: "forever", pos: "adv", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛvər/" },
        { word: "together", pos: "adv", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛðər/" },
        { word: "completely", pos: "adv", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/iːtli/" },
        { word: "suddenly", pos: "adv", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ʌdənli/" },
        { word: "everywhere", pos: "adv", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɛər/" },

        /* =============================================================
           5. PRONOUNS (Light Metric Syllables)
           ============================================================= */
        { word: "I", pos: "pron", type: "subject", rhythm: "♪", rime: "/aɪ/" },
        { word: "you", pos: "pron", type: "subject", rhythm: "♪", rime: "/uː/" },
        { word: "we", pos: "pron", type: "subject", rhythm: "♪", rime: "/iː/" },
        { word: "they", pos: "pron", type: "subject", rhythm: "♪", rime: "/eɪ/" },
        { word: "he", pos: "pron", type: "subject", rhythm: "♪", rime: "/iː/" },
        { word: "she", pos: "pron", type: "subject", rhythm: "♪", rime: "/iː/" },
        { word: "it", pos: "pron", type: "subject", rhythm: "♪ / ♬", rime: "/ɪt/" },
        { word: "me", pos: "pron", type: "object", rhythm: "♪", rime: "/iː/" },
        { word: "us", pos: "pron", type: "object", rhythm: "♪", rime: "/ʌs/" },
        { word: "them", pos: "pron", type: "object", rhythm: "♪", rime: "/ɛm/" },
        { word: "my", pos: "pron", type: "possessive", rhythm: "♪", rime: "/aɪ/" },
        { word: "your", pos: "pron", type: "possessive", rhythm: "♪", rime: "/ɔːr/" },
        { word: "our", pos: "pron", type: "possessive", rhythm: "♪", rime: "/aʊər/" },
        { word: "their", pos: "pron", type: "possessive", rhythm: "♪", rime: "/ɛər/" },
        { word: "this", pos: "pron", type: "demonstrative", rhythm: "♪ / ♩", rime: "/ɪs/" },
        { word: "that", pos: "pron", type: "demonstrative", rhythm: "♪ / ♩", rime: "/æt/" },
        { word: "these", pos: "pron", type: "demonstrative", rhythm: "♩", rime: "/iːz/" },
        { word: "those", pos: "pron", type: "demonstrative", rhythm: "♩", rime: "/oʊz/" },
        { word: "what", pos: "pron", type: "interrogative", rhythm: "♪", rime: "/ʌt/" },
        { word: "something", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌmθɪŋ/" },
        { word: "nothing", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌθɪŋ/" },
        { word: "someone", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌmwʌn/" },
        { word: "anyone", pos: "pron", type: "indefinite", rhythm: "♩ ♪ ♪", rime: "/ɛniwʌn/" },
        { word: "nobody", pos: "pron", type: "indefinite", rhythm: "♩ ♪ ♪", rime: "/ɒdi/" },
        { word: "everything", pos: "pron", type: "indefinite", rhythm: "♩ ♪ ♪", rime: "/ɪŋ/" },

        /* =============================================================
           6. ARTICLES & DETERMINERS (Unstressed Transitions)
           ============================================================= */
        { word: "the", pos: "det", type: "definite", rhythm: "♪", rime: "/ə/" },
        { word: "a", pos: "det", type: "indefinite", rhythm: "♪ / ♬", rime: "/ə/" },
        { word: "an", pos: "det", type: "indefinite", rhythm: "♪ / ♬", rime: "/ən/" },
        { word: "no", pos: "det", type: "quantifiers", rhythm: "♪", rime: "/oʊ/" },
        { word: "all", pos: "det", type: "quantifiers", rhythm: "♩", rime: "/ɔːl/" },
        { word: "some", pos: "det", type: "quantifiers", rhythm: "♪", rime: "/ʌm/" },
        { word: "any", pos: "det", type: "quantifiers", rhythm: "♪", rime: "/ɛni/" },
        { word: "every", pos: "det", type: "quantifiers", rhythm: "♩ ♪", rime: "/ɛvri/" },
        { word: "each", pos: "det", type: "quantifiers", rhythm: "♩", rime: "/iːtʃ/" },
        { word: "one", pos: "det", type: "number", rhythm: "♩", rime: "/wʌn/" },
        { word: "two", pos: "det", type: "number", rhythm: "♩", rime: "/uː/" },

        /* =============================================================
           7. PREPOSITIONS (Spatial, Motion, & Temporal)
           ============================================================= */
        { word: "in", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ɪn/" },
        { word: "on", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ɒn/" },
        { word: "at", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/æt/" },
        { word: "to", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/uː/" },
        { word: "of", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ʌv/" },
        { word: "for", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ɔːr/" },
        { word: "with", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ɪð/" },
        { word: "from", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/ʌm/" },
        { word: "by", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/aɪ/" },
        { word: "like", pos: "prep", type: "monosyllable", rhythm: "♪", rime: "/aɪk/" },
        { word: "through", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/uː/" },
        { word: "past", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/æst/" },
        { word: "down", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/aʊn/" },
        { word: "up", pos: "prep", type: "mono (motion)", rhythm: "♪", rime: "/ʌp/" },
        { word: "off", pos: "prep", type: "mono (motion)", rhythm: "♪ / ♩", rime: "/ɒf/" },
        { word: "out", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/aʊt/" },
        { word: "into", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɪntuː/" },
        { word: "onto", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɒntuː/" },
        { word: "upon", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɒn/" },
        { word: "after", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/æftər/" },
        { word: "before", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɔːr/" },
        { word: "under", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/ʌndər/" },
        { word: "over", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/oʊvər/" },
        { word: "across", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɒs/" },
        { word: "along", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɒŋ/" },
        { word: "beside", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/aɪd/" },
        { word: "between", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/iːn/" },
        { word: "inside", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/aɪd/" },
        { word: "outside", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/aɪd/" },
        { word: "behind", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "beyond", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/ɒnd/" },
        { word: "beneath", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/iːθ/" },
        { word: "without", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/aʊt/" },
        { word: "underneath", pos: "prep", type: "3-syllable", rhythm: "♪ ♪ ♩", rime: "/iːθ/" },

        /* =============================================================
           8. CONJUNCTIONS (Coordinating & Metric Connectors)
           ============================================================= */
        { word: "and", pos: "conj", type: "coordinating", rhythm: "♪ / ♬", rime: "/ænd/" },
        { word: "but", pos: "conj", type: "coordinating", rhythm: "♪ / ♬", rime: "/ʌt/" },
        { word: "or", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɔːr/" },
        { word: "nor", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɔːr/" },
        { word: "so", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/oʊ/" },
        { word: "yet", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɛt/" },
        { word: "than", pos: "conj", type: "comparative", rhythm: "♪", rime: "/æn/" },
        { word: "as", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/æz/" },
        { word: "when", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɛn/" },
        { word: "while", pos: "conj", type: "subordinating", rhythm: "♩", rime: "/aɪl/" },
        { word: "till", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɪl/" },
        { word: "until", pos: "conj", type: "subordinating", rhythm: "♪ ♩", rime: "/ɪl/" },
        { word: "though", pos: "conj", type: "subordinating", rhythm: "♪ / ♩", rime: "/oʊ/" },
        { word: "'cause", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɔːz/" },
        { word: "if", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɪf/" }
    ];

    /* =====================================================================
       FAST LOOKUP INDEX & PHONETIC FALLBACK ESTIMATOR
       ===================================================================== */
    const VOCAB_MAP = new Map();
    VOCABULARY.forEach(function(item) {
        VOCAB_MAP.set(item.word.toLowerCase(), item);
    });

    function estimateSyllables(cleanWord) {
        const w = cleanWord.toLowerCase().replace(/[^a-z]/g, '');
        if (!w || w.length <= 3) return 1;
        const stripped = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
        const matches = stripped.match(/[aeiouy]{1,2}/g);
        return matches ? Math.max(1, matches.length) : 1;
    }

    function estimateRhythmFallback(cleanWord) {
        const count = estimateSyllables(cleanWord);
        if (count <= 1) return '♩';
        if (count === 2) return '♩ ♪';
        if (count === 3) return '♩ ♪ ♪';
        return '♪ ♩ ♪ ♪';
    }

    function estimateRimeFallback(cleanWord) {
        const w = cleanWord.toLowerCase().replace(/[^a-z]/g, '');
        if (!w) return '–';
        const m = w.match(/[aeiouy]+[bcdfghjklmnpqrstvwxz]*$/);
        return m ? '/' + m[0] + '/' : '/' + w.slice(-2) + '/';
    }

    /* =====================================================================
       SYNTH CADENCE & INTERLINEAR ENGINE (HELPERS & LOOKUPS)
       ===================================================================== */
    const CadenceEngine = {
        getAllWords: function() {
            return VOCABULARY;
        },

        findWord: function(rawWord) {
            if (!rawWord) return null;
            const clean = rawWord.toLowerCase().replace(/[^a-z0-9'\-]/g, '');
            if (!clean) return null;
            if (VOCAB_MAP.has(clean)) {
                return VOCAB_MAP.get(clean);
            }
            if (clean.endsWith('s') && clean.length > 3 && VOCAB_MAP.has(clean.slice(0, -1))) {
                return VOCAB_MAP.get(clean.slice(0, -1));
            }
            return null;
        },

        getWordRime: function(rawWord) {
            if (!rawWord) return '–';
            const clean = rawWord.toLowerCase().replace(/[^a-z0-9'\-]/g, '');
            if (!clean) return '–';
            if (VOCAB_MAP.has(clean)) return VOCAB_MAP.get(clean).rime;
            const base = this.findWord(clean);
            if (base) return base.rime;
            return estimateRimeFallback(clean);
        },

        getWordRhythm: function(rawWord) {
            if (!rawWord) return '–';
            const clean = rawWord.toLowerCase().replace(/[^a-z0-9'\-]/g, '');
            if (!clean) return '–';
            if (VOCAB_MAP.has(clean)) return VOCAB_MAP.get(clean).rhythm;
            const base = this.findWord(clean);
            if (base) return base.rhythm;
            return estimateRhythmFallback(clean);
        },

        filterWords: function(options) {
            const pos = options.pos || 'all';
            const rhythm = options.rhythm || 'all';
            const rime = options.rime || 'all';
            const query = (options.query || '').toLowerCase().trim();

            return VOCABULARY.filter(function(item) {
                const matchPos = (pos === 'all' || item.pos === pos);
                const matchRhythm = (rhythm === 'all' || item.rhythm.indexOf(rhythm) !== -1);
                const matchRime = (rime === 'all' || item.rime === rime);
                const matchQuery = (!query || 
                    item.word.toLowerCase().indexOf(query) !== -1 || 
                    item.rime.toLowerCase().indexOf(query) !== -1 || 
                    item.type.toLowerCase().indexOf(query) !== -1
                );
                return matchPos && matchRhythm && matchRime && matchQuery;
            });
        },

        findSubstitutes: function(rawWord) {
            const entry = this.findWord(rawWord);
            if (!entry) {
                return {
                    sameRhyme: VOCABULARY.slice(0, 10),
                    sameRhythm: VOCABULARY.slice(10, 20),
                    sameClass: []
                };
            }

            const clean = entry.word.toLowerCase();
            return {
                sameRhyme: VOCABULARY.filter(function(w) {
                    return w.rime === entry.rime && w.word.toLowerCase() !== clean;
                }),
                sameRhythm: VOCABULARY.filter(function(w) {
                    return w.rhythm === entry.rhythm && w.word.toLowerCase() !== clean;
                }),
                sameClass: VOCABULARY.filter(function(w) {
                    return w.pos === entry.pos && w.word.toLowerCase() !== clean;
                })
            };
        },

        escapeHtml: function(text) {
            return String(text)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        },

        renderInterlinearHTML: function(text) {
            if (!text || !text.trim()) {
                return '<span style="font-size:0.75rem; color:#52678f; font-style:italic;">No lines yet...</span>';
            }

            const self = this;
            const lines = text.split('\n');
            let html = '';

            lines.forEach(function(lineText) {
                const trimmed = lineText.trim();
                if (!trimmed) return;
                if (/^\[[^\]]*\]$/.test(trimmed)) return;

                const words = trimmed.split(/\s+/);
                html += '<div class="interlinear-line">';

                words.forEach(function(w) {
                    const rime = self.getWordRime(w);
                    const rhythm = self.getWordRhythm(w);

                    html += '<div class="word-unit">';
                    html += '  <span class="w-text">' + self.escapeHtml(w) + '</span>';
                    html += '  <span class="w-cadence-sub">';
                    html += '    <span class="w-rhythm-badge">' + self.escapeHtml(rhythm) + '</span>';
                    html += '    <span class="w-rime">' + self.escapeHtml(rime) + '</span>';
                    html += '  </span>';
                    html += '</div>';
                });

                html += '</div>';
            });

            return html;
        }
    };

    /* =====================================================================
       ENGLISH SPELLCHECK & CONTEXTUAL PREPOSITION ENGINE
       ===================================================================== */
    const CORE_ENGLISH_WORDS = (
        "a about above across act acting action actions active actually add added adding address afraid after afternoon again against age ago agree ahead air all almost alone along already also although always am amazing america american among amount an analog and angel angels anger angle angry animal another answer any anyone anything anyway anywhere apart appear apple april arch arcade arcs are area arena arm arms around arrive arrived arriving art as ash ashes ask asked asking asleep at atmosphere attack attempt attention august author auto autumn avenue avoid awake aware away awesome awful back background bad badly bag balance ball band bang bank bar bare barely bark base based basic basis bass bat battle be beach beam beams bear beat beating beautiful became because become becomes becoming bed been before began begin beginning behind being believe believed below beneath beside besides best bet better between beyond big bike bill billion bird birds bit bite black blade blades blame blank blast blaze blazing bleed bleeding blend blind blindly block blood bloom blow blowing blue blur blurred board boat body bold bolt bomb bond bone bones book boom boot border bore born both bother bottle bottom bought bounce bound boulevard bow box boy boys brain brake brakes branch brand brave break breaking breaks breath breathe breathing breeze brick bridge bridges bright brightly brilliant bring bringing brings broad broke broken brother brought brown brush build building built bullet bullets burn burning burns burnt burst bus bush business busy but buy buying by " +
        "cab cabin cable cage cake call called calling calls calm came camera camp can canal cancel candle candy cannot can't cap cape capital captain capture car carbon card care careful carefully carry carrying case cash cast castle cat catch catching caught cause caused causes cave cease ceiling celebrate center central century certain certainly chain chains chair challenge chamber chance change changed changes changing channel chaos chapter character charge charming chase chased chases chasing cheap check checked cheer chemical chest chill chills chilled chilly chin choice choose chose chosen chrome chronic circle circles circuit circuits city claim class classic clean clear clearly click client cliff climb climbing clock clocks close closed closely closer closest cloth clothes cloud clouds cloudy club clue coast coat code coffee cold collapse collar collect color colors column combat combine come comes coming command comment common communicate company compare complete completely computer concentrate concern condition confirm connect connection consider consist constant contact contain continue control convert cool copy core corner corners correct cost cotton could couldn't count counter country couple courage course court cover covered covering crack crash crashing crawl crazy create created credit crew crime crimson crisp cross crossing crowd crowded crown cruel cruise cruising crush cry crying crystal cube cup cure curious current currently curve curves custom cut cutting cyber cycle " +
        "dad daily damage damp dance danced dances dancing danger dangerous dare dark darken darker darkest darkness dash data date daughter dawn day days dead deal dealing dealt dear death debate decade decay december decide decided decision deck declare deep deeper deepest deeply defeat defend define definitely degree delay delete delicate deliver demand demon demons dense deny depart depend depended depending depends depth describe desert deserve design desire desk desperate despite destroy detail details detect determine develop device devil dial diamond diamonds did didn't die died dies difference different difficult digital dim dimension dimensions dinner direct direction directly dirt dirty disappear disaster discover discuss disease disk display distance distant distinct disturb dive diving do dock doctor document does doesn't dog dogs doing dollar done don't door doors dot double doubt down downtown drag dragon drain drama dramatic draw drawing drawn dread dream dreamed dreaming dreams dreamt dress dressed drift drifting drill drink drinking drive driven driver drives driving drop dropped dropping drove drown drowning drug dry duck due dull during dust dusty duty dying dynamic " +
        "each eager ear early earn earth ease easily east eastern easy eat eating echo echoed echoes echoing edge edges edit edition educate effect effective effort egg eight either elaborate electric electrical electronic element elements elevate eleven else elsewhere email ember embers embrace emerge emotion emotional emphasis employ empty enable enclose encounter encourage end ended ending endless endlessly ends enemy energy engage engine engineer enjoy enough enter entered entering entire entirely entrance entry envelope environment equal equally equip era erase escape escaped escaping especially essential establish estate estimate eternal eternity europe european even evening evenings event events ever every everybody everyone everything everywhere evidence evil exact exactly examine example exceed excellent except exchange excite excited exciting excuse execute exercise exist existence exit expand expect expense expensive experience experiment expert explain explode explore explosion export expose express extend extent extra extreme extremely eye eyes " +
        "face faced faces facing fact factor fade faded fades fading fail failed failing fails failure faint fair fairly faith fall fallen falling falls false fame familiar family famous fan fancy far fare farm fast faster fastest fat fatal fate father fault favor favorite fear feared fears feather feature february federal feed feeding feel feeling feelings feels feet fell fellow felt female fence festival fetch fever few fiber fiction field fields fierce fifteen fifth fifty fight fighting figure file fill filled filling film filter final finally finance find finding finds fine finger fingers finish finished fire fired fires firm first fish fist fit five fix fixed flag flame flames flash flashed flashes flashing flat flavor flaw flee fleet flesh flew flies flight flip float floating flood floor floors flow flowing flows fluid flush fly flying foam focus focused focusing fog foggy fold folk follow followed following follows fond food fool foolish foot football for forbid force forced forces forecast foreign forest forever forget forgot forgotten form formal format former formerly forth fortune forty forward fought found foundation four fourth fraction frame frames frank free freedom freely freeze freezing freeway freeways french frequency frequent frequently fresh friction friend friendly friends friendship fright frighten from front frost frozen fruit fry fuel full fully fun function fund funny fur furious furniture further future " +
        "gain galaxy gale gallery game games gang gap garage garden gas gasp gate gates gather gave gaze gazed gazing gear gem general generally generate generation generous gentle gently genuine gesture get gets getting ghost ghosts giant gift girl girls give given gives giving glad glance glare glass glasses gleam gliding glimpse glitter global globe gloom gloomy glory glove glow glowing glows go goal god gods goes going gold golden gone gonna good goodbye goods goose got gotta gotten govern grab grabbed grace grade gradual gradually grain grand grant grasp grass grateful grave gravel gravity gray great greater greatest greatly green greet grey grid grief grin grind grip groan ground group grow growing grown grows growth guard guess guest guide guilt guilty guitar gulf gun guy guys " +
        "habit had hadn't hail hair half hall hallway halt hammer hand handle handled hands hang hanging happen happened happens happily happy harbor hard hardly harm harmony harsh harvest has hasn't haste hat hate hated hates have haven't having haze hazy he head headed heading heads heal health healthy hear heard hearing heart heartbeat heartbeats hearts heat heaven heavy heel height held hell hello helmet help helped helpful helping helpless hence her here hero heroes hers herself hesitate hid hidden hide hiding high higher highest highway highways hill hills him himself hint hip hire his history hit hitting hold holding holds hole holes holiday hollow home homeless homes honest honestly honey honor hood hook hope hoped hopeful hopeless hopes horizon horizons horn horror horse hospital host hot hotel hour hours house houses hover hovering how however huge human humble humor hundred hung hunger hungry hunt hunting hurry hurt hurting husband hustle hyper " +
        "i i'd i'll i'm i've ice icy idea ideal identify identity idle if ignore ill illegal illusion image images imagine immediate immediately impact implement imply import importance important impose impossible impress improve impulse in inch incident include including income increase incredible indeed index indicate individual indoor industry inevitable infant infect influence inform information initial initially inject injure inner innocent input inquire insect inside insist inspect inspire install instance instant instead instinct instruct instrument intact intend intense intensity intent intention interact interest interested interesting interior internal international internet interpret interrupt interval intimate into introduce invade invent invest investigate invite involve iron is island isolate issue it it's item items its itself " +
        "jacket jail jam january jar jaw jazz jeans jet jewel job jobs join joined joining joint joke journey joy judge judgment juice july jump jumped jumping june jungle junior just justice justify " +
        "keen keep keeping keeps kept key keyboard keys kick kicked kicking kid kids kill killed killing kind kinda kindly kindness king kingdom kiss kissed kisses kissing kit kitchen knee kneel knees knew knife knight knock knocked knocking know knowing known knows " +
        "label labor lace lack ladder ladies lady laid lake lamb lamp land landed landing lane lanes language lap large largely laser lasers last lasted lasting lastly late lately later latest laugh laughed laughing laughter launch law lawn laws lawyer lay layer layers laying lead leader leading leads leaf league lean leaned leaning leap learn learned learning least leather leave leaves leaving led ledge left leg legal legend legends legs leisure lemon lend length lens less lesson let let's lets letter letters level liberty library license lid lie lied lies life lift lifted lifting light lighted lighter lightest lighting lightly lightning lights like liked likely likes limb limit limited line lines linger link linked lion lip lips liquid list listen listened listening lit literally literature little live lived lively lives living load loaded loading loan local locate location lock locked locking lodge log logic lone lonely long longer longest look looked looking looks loop loose lose loses losing loss lost lot lots loud loudly lounge love loved lovely lover lovers loves loving low lower lowest loyal luck lucky luggage lump lunch lung luxury " +
        "machine machines mad made magazine magic magical magnet magnetic magnificent maid mail main mainly maintain major majority make maker makes making male mall man manage manager manner many map march margin mark marked market marks marriage married marry mask mass massive master match matches mate material matter mature may maybe mayor me meal mean meaning means meant meanwhile measure meat mechanic mechanical medal media medical medicine medium meet meeting meets melody melt melted melting member members memory memories men mend mental mention menu merchant mercy mere merely merge merit mess message messages metal meter method metric metro mid middle midnight midst might mighty mild mile miles military milk mill million mind minds mine mineral minimal minimum minister minor minority minute minutes miracle mirror mirrors miss missed missing mist misty mix mixed mixture moan mobile mode model moderate modern modest modify moisture moment moments monday money monitor monkey monster month months mood moods moon moonlight moonlit moral more moreover morning mornings mortal most mostly motel mother motion motive motor mount mountain mountains mouse mouth move moved movement moves moving much mud multiple multiply murder muscle museum music musical musician must mustn't mute mutual my myself mystery mysterious " +
        "nail naive naked name named namely names narrow nation national native natural naturally nature navigate near nearby nearly neat necessary neck need needed needs negative neglect neighbor neither neon neons nerve nerves nervous nest net network neutral never nevertheless new newly news next nice nicely night nightmare nights nine ninety ninth no nobody nod nodded noise noisy none noon nor normal normally north northern nose not note noted notes nothing notice noticed notify notion noun novel november now nowhere nuclear nude number numbers numerous nurse nut " +
        "oak obey object observe obtain obvious obviously occasion occasional occasionally occupy occur occurred ocean october odd odds of off offend offer offered offering office officer official often oh oil okay old older oldest olive on once one ones ongoing onion online only onto open opened opening openly operate opinion opponent opportunity oppose opposite option or orange orbit order ordinary organ organic orient origin original originally other others otherwise ought our ours ourselves out outcome outdoor outer outfit outlet outline output outside outstanding oven over overall overcome overflow overhead overlap overlook overnight overpass own owned owner ownership oxygen " +
        "pace pack package packed packet pad page paid pain painful paint painted painting pair palace pale palm pan panel panic pant paper parade parallel parcel pardon parent parents park parked parking part partial partially particle particular particularly partly partner partners parts party pass passed passes passing passion passive past paste pat patch path paths patience patient patrol pattern pause paved pay paying payment peace peaceful peak pearl pedal peek peel peer pen penalty pencil people pepper per perceive percent perception perfect perfectly perform performance perhaps period permanent permission permit persist person personal personality personally perspective persuade pet phase phenomenon philosophy phone photo photograph phrase physical physically piano pick picked picking picture pictures pie piece pieces pierce pig pile pill pillar pillow pilot pin pine pink pioneer pipe pistol pit pitch pity place placed places plain plan plane planes planet planets planned planning plant plants plasma plastic plate platform play played player players playing plays plaza plead pleasant please pleased pleasure plenty plot plow plug plunge plural plus pocket poem poet poetry point pointed pointing points poison pole police policy polish polite political politics poll pollute pollution pond pool poor pop popular population porch port portal portion portrait pose position positive possess possible possibly post pot potato potential pound pour poured pouring powder power powerful practical practice praise pray prayer preach precede precious precise precisely predict prefer pregnant prejudice preliminary premier prepare prepared presence present preserve press pressed pressing pressure presumably pretend pretty prevail prevent previous previously price pride priest primary prime primitive prince princess principal principle print printed prior prison prisoner private privilege prize probable probably problem problems procedure proceed process produce produced producer product production profession professional profile profit program progress project promise promised promises promote prompt proof proper properly property proportion propose protect protection protein protest proud prove proved proven provide provided provides province provision provoke pub public publish pull pulled pulling pulse pulses pump punch punish pupil purchase pure purely purple purpose pursue push pushed pushing put putting puzzle " +
        "qualify quality quantity quarter queen quest question questions quick quickly quiet quietly quit quite quote " +
        "rabbit race raced races racing rack radar radial radiant radio radios rage raid rail railroad rain rainbow rained raining rains rainy raise raised raises raising rally ran random range rank rapid rapidly rare rarely rat rate rather ratio raw ray rays reach reached reaches reaching react reaction read reader reading ready real realistic reality realize realized really realm rear reason reasonable reasons rebel recall receive received recent recently reception recipe recognize recommend record recorded recording recover recruit red reduce refer reflect reflected reflection reform refuse regard regardless regime region register regret regular regularly reign reinforce reject relate related relation relationship relative relatively relax release released relevant reliable relief relieve religion religious rely remained remaining remains remark remember reminded remind remote remove render renew rent repair repeat repeated replace replaced reply report represent representative request require rescue research resemble reserve reside resident resign resist resolve resort resource respect respond response responsibility rest restaurant restore restrain restrict result resume retail retain retire retreat return returned returning reveal revealed revenge revenue reverse review revise revive revolution reward rhythm rhythms ribbon rice rich rid ride rider rides ridge riding rifle right rightly rigid rim ring ringing rings riot rip ripe rise risen rises rising risk ritual rival river road roads roam roaming roar roaring roast rob rock rocket rocks rod rode role roll rolled rolling roman romance romantic roof roofs rooftop rooftops room rooms root roots rope rose roses rot rotate rough roughly round route routine row royal rub rubber rude ruin ruined ruins rule ruler rules run runner running runs rural rush rushed rushing rust rusty " +
        "sacred sad sadly safe safely safety said sail sailing saint sake salad salary sale sales salt same sample sand sandwich sang sank satellite satisfy saturday sauce save saved saves saving saw say saying says scale scan scandal scar scarce scare scared scarf scary scatter scene scenes scent schedule scheme scholar school science scientific scientist scissors scope score scorn scout scramble scrap scratch scream screamed screaming screen screens screw script scroll scrub sea seal search searched searching season seasons seat second secondary seconds secret secrets section sections sector secure security see seeing seek seeking seem seemed seems seen segment seize seldom select selection self sell selling send sending sends senior sense senses sensitive sent sentence separate separated sequence series serious seriously servant serve served service session set sets setting settle settled seven seventeen seventh seventy several severe sew sex shade shades shadow shadows shake shaken shaking shall shallow shame shape shaped shapes share shared sharp sharply shatter shattered shave she shed sheep sheer sheet sheets shelf shell shelter shield shift shifted shifting shine shines shining shiny ship ships shirt shock shocked shoe shoes shoot shooting shop shore short shortly shot shots should shouldn't shoulder shoulders shout shouted shouting shove show showed shown shows shower shrink shut shutting shy side sides sidewalk sigh sighed sight sights sign signal signals signature silence silent silently silk silly silver similar simple simply sin since sincere sing singer singing single sink sinking sins sip sir sister sit site sites sitting situate situation six sixteen sixth sixty size skate sketch ski skill skills skin skip skirt skull sky skyline skylines slab slam slammed slap slash slave sleep sleeping sleeve slice slick slide sliding slight slightly slim slip slipped slipping slope slot slow slowed slower slowly slum small smart smash smashed smell smile smiled smiles smiling smoke smokes smoking smooth smoothly snake snap snapped snatch sneak sneaker sniff snow soaked soap soar soaring social society sock soda soft softly software soil solar sold soldier sole solely solid solution solve solved some somebody somehow someone something sometimes somewhat somewhere son song songs soon soothe sophisticated sore sorrow sorry sort sought soul souls sound sounded sounding sounds soup source south southern space spaces spade span spare spark sparks sparkle speak speaker speaking speaks special species specific specifically specify spectacle speech speed speeding spell spelled spelling spend spending spent sphere spice spider spill spin spinning spirit spirits spite splash split spoil spoke spoken sponsor spoon sport sports spot spots spray spread spring springs sprint spy squad square squeeze stable stack stadium staff stage stages stain stair stairs stake stale stalk stall stamp stand standard standing stands star stare stared stares staring stars start started starting starts starve state stated statement station status stay stayed staying stays steady steal stealing steam steel steep steer stem step stepped steps stereo stereos stick sticking stiff still sting stink stir stock stomach stone stones stood stool stoop stop stopped stopping store stored stores storm storms stormy story stove straight strain strand strange stranger strangers strap strategy straw stray streak stream streams street streetlights streets strength stress stretch strict strictly strike striking string strings strip stripe stripes strive stroke strong stronger strongest strongly struck structure struggle stuck student studio study stuff stumble stump stun stunning stupid style subject submit subsequent substance substantial substitute subtle suburb succeed success successful such suck sudden suddenly suffer sufficient sugar suggest suit suitable suite sulfur sum summary summer summit sun sunday sunlight sunlit sunny sunrise sunset sunshine super superb superior supermarket supervise supper supply support support suppose supposed supreme sure surely surface surge surging surgical surprise surprised surprising surrender surround survey survive suspect suspend sustain swallow swamp swan swap swarm sway swear sweat sweater sweep sweeping sweet swell swept swift swiftly swim swimming swing swinging switch sword swore sworn symbol sympathetic sympathy symptom sync synth synthesizer synthesizers synths system systems " +
        "table tables tablet tackle tag tail taillight taillights take taken takes taking tale talent talk talked talking tall tame tan tank tap tape tapes target task taste taught tax taxi tea teach teacher teaching team tear tearing tears tease technical technique technology teen teenager teenagers teeth telephone television tell telling tells temper temperature temple temporary tempt ten tend tendency tender tennis tense tent tenth term terms terrible terribly territory terror test text texture than thank thanks that that's the theater theatre thee their theirs them theme themes themselves then theory therapy there there's therefore these they they'd they'll they're they've thick thief thigh thin thing things think thinking thinks third thirst thirsty thirteen thirty this thorn thorough thoroughly those though thought thoughts thousand thread threat threaten three threshold threw thrill thrilling throat throne through throughout throw throwing thrown thrust thumb thunder thursday thus ticket tide tie tied tight tightly till tilt timber time timeless times timing tin tiny tip tire tired tissue title to toast tobacco today toe together toilet token told tolerate toll tomato tomorrow ton tone tones tongue tonight too took tool tools tooth top topic torch tore torn torture toss total totally touch touched touches touching tough tour tourist toward towards towel tower towers town toy trace track tracks trade tradition traditional traffic tragedy trail trails train trained training trait transfer transform transit translate transmit transparent transport trap trapped trash travel traveled traveling tray tread treasure treat treaty tree trees tremble trembling trend trial triangle tribe trick tricks tried tries trigger trim trip triple triumph trivial troop trouble truck true truly trunk trust truth try trying tube tuck tuesday tug tumble tune tuned tunes tunnel turn turned turning turns turtle twelve twenty twice twilight twin twins twist twisted two type typical typically tyre " +
        "ugly ultimate ultimately umbrella unable unaware uncle under undergo underground underneath understand understanding understood undertake undo uneasy unexpected unfortunately uniform union unique unit unite united universal universe university unknown unless unlike unlikely unlimited unload unlock unnecessary unpleasant until unto unusual up update upgrade uphold upon upper upset upside upstairs urban urge urgent us usage use used useful user uses using usual usually utility utter utterly " +
        "vacant vacation vacuum vague vain valid valley valuable value values van vanish vanished vanishing vanity vapor variety various vary vast vault vector vegetable vehicle veil vein velvet vendor venture venue verb verbal verdict verify version versus vertical very vessel vest veteran via viable vibrant vibrate vibration vice victim victory video view viewer views vigor village villain vine vintage vinyl violate violence violent violet violin virtual virtue virus visible vision visit visitor visual vital vivid vocal voice voices void voltage volume voluntary volunteer vote vow vowel voyage " +
        "wage wages wagon waist wait waited waiting wake waken waking walk walked walking wall walls wallet wander wandered wandering wanna want wanted wanting wants war ward ware warm warmth warn warning warrant warrior wash washed washing waste watch watched watches watching water waterfall waterproof wave waved waves waving wax way ways we we'd we'll we're we've weak weaken weakness wealth wealthy weapon weapons wear wearing weary weather weave web wedding wednesday weed week weekend weekends weekly weep weeping weigh weight weird welcome welfare well went were weren't west western wet whale what what's whatever wheat wheel wheels when whenever where whereas whereby wherever whether which while whip whisper whispered whispering whistle white who whoever whole wholly whom whose why wicked wide widely widen wider widespread widow width wife wild wildly will willing willingness willow win wind winding window windows winds windy wine wing wings wink winner winter wipe wiped wire wires wisdom wise wish wished wishes wit witch with withdraw within without witness wolf woman women won won't wonder wondered wonderful wondering wood wooden woods wool word words wore work worked worker workers working works workshop world worlds worm worn worry worrying worse worship worst worth worthy would wouldn't wound wrap wrapped wrath wreck wreckage wrist write writer writers writes writing written wrong wrote " +
        "yard yawn yeah year yearly years yell yelled yelling yellow yes yesterday yet yield you you'd you'll you're you've young younger youngest your yours yourself yourselves youth " +
        "zeal zero zip zone zoned zones zoom zooming"
    ).split(/\s+/);

    const ENGLISH_DICT = new Set(CORE_ENGLISH_WORDS);
    VOCABULARY.forEach(function(item) {
        if (item && item.word) {
            ENGLISH_DICT.add(item.word.toLowerCase());
        }
    });

    const USER_IGNORED_WORDS = new Set();

    const COMMON_TYPO_MAP = {
        "teh": "the", "adn": "and", "nad": "and", "midnite": "midnight",
        "midnght": "midnight", "midnigt": "midnight", "nite": "night", "tonite": "tonight",
        "nigt": "night", "nigth": "night", "lighs": "lights", "ligths": "lights",
        "ligt": "light", "neoon": "neon", "recieve": "receive", "recieved": "received",
        "seperate": "separate", "untill": "until", "tommorow": "tomorrow", "tomorow": "tomorrow",
        "rythm": "rhythm", "rithm": "rhythm", "rythms": "rhythms", "becuase": "because",
        "beacuse": "because", "beleive": "believe", "definately": "definitely", "occured": "occurred",
        "realy": "really", "throguh": "through", "throug": "through", "trough": "through",
        "shaddow": "shadow", "shaddows": "shadows", "hiway": "highway", "hihgway": "highway",
        "forver": "forever", "forevr": "forever", "alwasy": "always", "alwyas": "always",
        "streats": "streets", "stret": "street", "drving": "driving", "driveing": "driving",
        "shinning": "shining", "shineing": "shining", "runing": "running", "chace": "chase",
        "chaceing": "chasing", "arcde": "arcade", "memmories": "memories", "memorys": "memories",
        "silhoutte": "silhouette", "sillhouette": "silhouette", "horizn": "horizon", "lasre": "laser",
        "syntheziser": "synthesizer", "syntesizer": "synthesizer", "freway": "freeway",
        "bulevard": "boulevard", "elctric": "electric", "gloden": "golden", "silnce": "silence",
        "slience": "silence", "alot": "a lot", "wich": "which", "whith": "with", "wiht": "with",
        "fadding": "fading", "fadeing": "fading", "burnning": "burning", "staringg": "staring",
        "chorme": "chrome", "crome": "chrome", "lazers": "lasers", "driftingg": "drifting",
        "dreamingg": "dreaming", "lonley": "lonely", "alon": "alone", "alonw": "alone",
        "togather": "together", "togehter": "together", "wher": "where", "whre": "where",
        "waht": "what", "htat": "that", "taht": "that", "thsi": "this", "whit": "with",
        "youre": "you're", "dont": "don't", "cant": "can't", "wont": "won't", "didnt": "didn't",
        "isnt": "isn't", "arent": "aren't", "wasnt": "wasn't", "werent": "weren't",
        "im": "I'm", "ive": "I've"
    };

    function levenshteinDistance(a, b) {
        const m = a.length, n = b.length;
        if (Math.abs(m - n) > 3) return 99;
        const dp = [];
        for (let i = 0; i <= m; i++) {
            dp[i] = new Array(n + 1).fill(0);
            dp[i][0] = i;
        }
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
            }
        }
        return dp[m][n];
    }

    function preserveCase(original, replacement) {
        if (!original || !replacement) return replacement;
        if (original === original.toUpperCase() && original.length > 1) return replacement.toUpperCase();
        if (original[0] === original[0].toUpperCase() && original[0] !== original[0].toLowerCase()) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
        return replacement;
    }

    const SpellEngine = {
        getDictionarySize: function() {
            return ENGLISH_DICT.size;
        },

        addIgnoredWord: function(word) {
            if (word) USER_IGNORED_WORDS.add(String(word).toLowerCase().trim());
        },

        isKnownWord: function(rawWord) {
            const cleaned = String(rawWord || '').replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
            if (!cleaned) return true;
            if (/^\d+(st|nd|rd|th|s)?$/i.test(cleaned)) return true;

            const lower = cleaned.toLowerCase();
            if (USER_IGNORED_WORDS.has(lower)) return true;
            if (COMMON_TYPO_MAP[lower]) return false;
            if (ENGLISH_DICT.has(lower)) return true;

            if (lower.endsWith("'s") || lower.endsWith("’s")) {
                if (ENGLISH_DICT.has(lower.slice(0, -2))) return true;
            }
            if (lower.endsWith("s'") && ENGLISH_DICT.has(lower.slice(0, -1))) return true;

            if (lower.includes('-')) {
                const parts = lower.split('-').filter(Boolean);
                if (parts.length > 1 && parts.every(function(p) { return SpellEngine.isKnownWord(p); })) return true;
            }

            if (lower.endsWith('ies') && lower.length > 4 && ENGLISH_DICT.has(lower.slice(0, -3) + 'y')) return true;
            if (lower.endsWith('ied') && lower.length > 4 && ENGLISH_DICT.has(lower.slice(0, -3) + 'y')) return true;
            if (lower.endsWith('es') && lower.length > 3 && ENGLISH_DICT.has(lower.slice(0, -2))) return true;
            if (lower.endsWith('s') && lower.length > 2 && ENGLISH_DICT.has(lower.slice(0, -1))) return true;
            if (lower.endsWith('ed') && lower.length > 3) {
                const stem = lower.slice(0, -2);
                if (ENGLISH_DICT.has(stem) || ENGLISH_DICT.has(stem + 'e')) return true;
                if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && ENGLISH_DICT.has(stem.slice(0, -1))) return true;
            }
            if (lower.endsWith('ing') && lower.length > 4) {
                const stem = lower.slice(0, -3);
                if (ENGLISH_DICT.has(stem) || ENGLISH_DICT.has(stem + 'e')) return true;
                if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2] && ENGLISH_DICT.has(stem.slice(0, -1))) return true;
            }
            if (lower.endsWith('er') && lower.length > 3) {
                const stem = lower.slice(0, -2);
                if (ENGLISH_DICT.has(stem) || ENGLISH_DICT.has(stem + 'e')) return true;
            }
            if (lower.endsWith('est') && lower.length > 4) {
                const stem = lower.slice(0, -3);
                if (ENGLISH_DICT.has(stem) || ENGLISH_DICT.has(stem + 'e')) return true;
            }
            if (lower.endsWith('ly') && lower.length > 3) {
                const stem = lower.slice(0, -2);
                if (ENGLISH_DICT.has(stem) || ENGLISH_DICT.has(stem + 'e')) return true;
                if (lower.endsWith('ily') && ENGLISH_DICT.has(lower.slice(0, -3) + 'y')) return true;
            }
            if (lower.endsWith('ness') && lower.length > 5 && ENGLISH_DICT.has(lower.slice(0, -4))) return true;
            if (lower.endsWith('less') && lower.length > 5 && ENGLISH_DICT.has(lower.slice(0, -4))) return true;
            if (lower.endsWith('ful') && lower.length > 4 && ENGLISH_DICT.has(lower.slice(0, -3))) return true;

            return false;
        },

        getSuggestions: function(word) {
            const lower = String(word || '').toLowerCase().replace(/^[^a-zA-Z']+|[^a-zA-Z']+$/g, '');
            if (!lower) return [];
            if (COMMON_TYPO_MAP[lower]) return [COMMON_TYPO_MAP[lower]];
            const candidates = [];
            const len = lower.length;
            ENGLISH_DICT.forEach(function(dictWord) {
                if (Math.abs(dictWord.length - len) <= 2) {
                    const dist = levenshteinDistance(lower, dictWord);
                    if (dist <= 2) candidates.push({ word: dictWord, dist: dist });
                }
            });
            candidates.sort(function(a, b) { return a.dist - b.dist || a.word.localeCompare(b.word); });
            return candidates.slice(0, 3).map(function(c) { return c.word; });
        },

        analyzeEnglishText: function(rawText) {
            const issues = [];
            const lines = String(rawText || '').split('\n');

            const ON_SURFACE_NOUNS = new Set([
                'highway', 'highways', 'freeway', 'freeways', 'expressway', 'interstate',
                'overpass', 'road', 'roads', 'boulevard', 'boulevards', 'avenue', 'roof', 'rooftop', 'rooftops',
                'floor', 'screen', 'screens', 'radio', 'radios', 'horizon', 'stage',
                'fire', 'foot', 'board', 'boards', 'coast', 'island', 'edge', 'blacktop'
            ]);
            const IN_ENCLOSED_OR_MEDIUM_NOUNS = new Set([
                'car', 'cars', 'cab', 'taxi', 'vehicle', 'dark', 'darkness', 'shadow', 'shadows',
                'rain', 'rains', 'fog', 'haze', 'mist', 'sky', 'air', 'distance', 'mirror', 'mirrors',
                'dream', 'dreams', 'memory', 'memories', 'silence', 'twilight', 'neon',
                'city', 'town', 'world', 'room', 'orbit', 'motion', 'love', 'vain'
            ]);
            const WEEKDAYS = new Set(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']);
            const MONTHS_SEASONS = new Set([
                'january', 'february', 'march', 'april', 'may', 'june', 'july',
                'august', 'september', 'october', 'november', 'december',
                'summer', 'winter', 'spring', 'autumn', 'fall'
            ]);
            const AT_TIME_NOUNS = new Set(['midnight', 'noon', 'dawn', 'dusk', 'sunrise', 'sunset']);
            const IN_DAYPART_NOUNS = new Set(['morning', 'afternoon', 'evening']);

            lines.forEach(function(lineStr, lineIdx) {
                const trimmed = lineStr.trim();
                if (!trimmed || /^\[[^\]]*\]$/.test(trimmed)) return;

                const tokens = [];
                const regex = /\S+/g;
                let m;
                let wordIdx = 0;
                while ((m = regex.exec(lineStr)) !== null) {
                    const raw = m[0];
                    const clean = raw.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
                    tokens.push({
                        raw: raw, clean: clean, lower: clean.toLowerCase(),
                        wordIdx: wordIdx++, charStart: m.index, charEnd: m.index + raw.length
                    });
                }

                tokens.forEach(function(tok, i) {
                    if (!tok.clean) return;

                    if (tok.clean === 'i') {
                        issues.push({
                            type: 'spell', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean, phrase: tok.clean,
                            suggestions: ['I'], reason: 'Pronoun "I" should be capitalized in English.'
                        });
                        return;
                    }

                    if (!SpellEngine.isKnownWord(tok.clean)) {
                        const suggs = SpellEngine.getSuggestions(tok.clean).map(function(s) {
                            return preserveCase(tok.clean, s);
                        });
                        issues.push({
                            type: 'spell', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean, phrase: tok.clean,
                            suggestions: suggs,
                            reason: suggs.length ? 'Possible spelling error: "' + tok.clean + '"' : 'Unknown English word: "' + tok.clean + '"'
                        });
                    }

                    if (i > 0 && tok.lower === tokens[i - 1].lower && tok.lower.length > 0 &&
                        ['la', 'na', 'ha', 'oh', 'hey', 'yeah', 'no', 'go', 'neon'].indexOf(tok.lower) === -1) {
                        issues.push({
                            type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean,
                            phrase: tokens[i - 1].clean + ' ' + tok.clean,
                            suggestions: [tokens[i - 1].clean], replaceSpanTokens: [i - 1, i],
                            reason: 'Repeated word "' + tok.clean + '"'
                        });
                    }

                    const w = tok.lower;
                    const next1 = tokens[i + 1] ? tokens[i + 1].lower : '';
                    const next2 = tokens[i + 2] ? tokens[i + 2].lower : '';
                    const next3 = tokens[i + 3] ? tokens[i + 3].lower : '';
                    const prev1 = tokens[i - 1] ? tokens[i - 1].lower : '';

                    if (w === 'a' && next1) {
                        const vowelStart = /^[aeiou]/i.test(next1);
                        const consonantExceptions = /^(one|once|use|used|user|usual|usually|unit|united|unique|universal|universe|university|euro|european)/i.test(next1);
                        const silentH = /^(hour|hours|honest|honestly|honor|heir)/i.test(next1);
                        if ((vowelStart && !consonantExceptions) || silentH) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean,
                                phrase: tok.clean + ' ' + tokens[i + 1].clean,
                                suggestions: [preserveCase(tok.clean, 'an')],
                                reason: 'Use "an" before vowel sound ("' + tokens[i + 1].clean + '")'
                            });
                        }
                    } else if (w === 'an' && next1) {
                        const vowelStart = /^[aeiou]/i.test(next1);
                        const consonantExceptions = /^(one|once|use|used|user|usual|usually|unit|united|unique|universal|universe|university|euro|european)/i.test(next1);
                        const silentH = /^(hour|hours|honest|honestly|honor|heir)/i.test(next1);
                        if ((!vowelStart && !silentH) || consonantExceptions) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean,
                                phrase: tok.clean + ' ' + tokens[i + 1].clean,
                                suggestions: [preserveCase(tok.clean, 'a')],
                                reason: 'Use "a" before consonant sound ("' + tokens[i + 1].clean + '")'
                            });
                        }
                    }

                    if (w === 'in' || w === 'on' || w === 'at') {
                        const hasDet = (next1 === 'the' || next1 === 'my' || next1 === 'our' || next1 === 'your' || next1 === 'a' || next1 === 'this');
                        const targetNoun = hasDet ? next2 : next1;
                        const ctxSnippet = hasDet && tokens[i + 2]
                            ? tok.clean + ' ' + tokens[i + 1].clean + ' ' + tokens[i + 2].clean
                            : (next1 && tokens[i + 1] ? tok.clean + ' ' + tokens[i + 1].clean : tok.clean);

                        if ((w === 'on' || w === 'at') && next1 === 'the' && IN_DAYPART_NOUNS.has(next2)) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'in')],
                                reason: 'Time of day takes "in" ("in the ' + next2 + '")'
                            });
                        }

                        if (w === 'on' && next1 === 'night') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'at'), preserveCase(tok.clean, 'in')],
                                reason: 'Use "at night" (not "on night")'
                            });
                        } else if (w === 'on' && next1 === 'the' && next2 === 'night' &&
                            next3 !== 'of' && next3 !== 'before' && next3 !== 'after' && next3 !== 'we' && next3 !== 'that') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'in'), preserveCase(tok.clean, 'at')],
                                reason: 'General nighttime takes "in the night" or "at night"'
                            });
                        }

                        if ((w === 'in' || w === 'on') && AT_TIME_NOUNS.has(next1)) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'at')],
                                reason: 'Exact time point "' + next1 + '" normally takes "at ' + next1 + '"'
                            });
                        }

                        if ((w === 'in' || w === 'at') && WEEKDAYS.has(next1)) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'on')],
                                reason: 'Days of the week take "on" ("on ' + tokens[i + 1].clean + '")'
                            });
                        }

                        if ((w === 'on' || w === 'at') && (MONTHS_SEASONS.has(next1) || /^(19|20)\d{2}$/.test(next1))) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                suggestions: [preserveCase(tok.clean, 'in')],
                                reason: 'Months, seasons, and years take "in" ("in ' + tokens[i + 1].clean + '")'
                            });
                        }

                        if (w === 'in' && targetNoun && ON_SURFACE_NOUNS.has(targetNoun)) {
                            if (!(targetNoun === 'fire' && hasDet)) {
                                issues.push({
                                    type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                    raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                    suggestions: [preserveCase(tok.clean, 'on')],
                                    reason: '"' + targetNoun + '" typically uses "on" (e.g. "on ' + (hasDet ? tokens[i + 1].clean + ' ' : '') + targetNoun + '")'
                                });
                            }
                        }

                        if (w === 'on' && targetNoun && IN_ENCLOSED_OR_MEDIUM_NOUNS.has(targetNoun)) {
                            if (!(targetNoun === 'air' && next1 === 'the') && !(targetNoun === 'neon' && prev1 === 'glow')) {
                                issues.push({
                                    type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                    raw: tok.raw, clean: tok.clean, phrase: ctxSnippet,
                                    suggestions: [preserveCase(tok.clean, 'in')],
                                    reason: '"' + targetNoun + '" normally takes "in" (e.g. "in ' + (hasDet ? tokens[i + 1].clean + ' ' : '') + targetNoun + '")'
                                });
                            }
                        }

                        if (w === 'on' && next1 === 'front' && next2 === 'of') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: 'on front of',
                                suggestions: [preserveCase(tok.clean, 'in')],
                                reason: 'Fixed phrase is "in front of"'
                            });
                        }
                        if (w === 'in' && next1 === 'top' && next2 === 'of') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: 'in top of',
                                suggestions: [preserveCase(tok.clean, 'on')],
                                reason: 'Fixed phrase is "on top of"'
                            });
                        }
                        if (w === 'at' && next1 === 'the' && next2 === 'middle') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: 'at the middle',
                                suggestions: [preserveCase(tok.clean, 'in')],
                                reason: 'Fixed phrase is "in the middle"'
                            });
                        }
                        if (w === 'on' && next1 === 'my' && next2 === 'opinion') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: 'on my opinion',
                                suggestions: [preserveCase(tok.clean, 'in')],
                                reason: 'Fixed phrase is "in my opinion"'
                            });
                        }

                        if ((prev1 === 'listen' || prev1 === 'listening' || prev1 === 'listened') && (w === 'in' || w === 'on' || w === 'at')) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: prev1 + ' ' + tok.clean,
                                suggestions: ['to'], reason: '"' + prev1 + '" takes preposition "to"'
                            });
                        }
                        if ((prev1 === 'depend' || prev1 === 'depends' || prev1 === 'depending' || prev1 === 'rely' || prev1 === 'focus' || prev1 === 'focused') && (w === 'in' || w === 'at')) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: prev1 + ' ' + tok.clean,
                                suggestions: ['on'], reason: '"' + prev1 + '" takes preposition "on"'
                            });
                        }
                        if ((prev1 === 'believe' || prev1 === 'believed' || prev1 === 'interested') && w === 'on') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: prev1 + ' ' + tok.clean,
                                suggestions: ['in'], reason: '"' + prev1 + '" takes preposition "in"'
                            });
                        }
                        if ((prev1 === 'good' || prev1 === 'bad') && w === 'in' && next1 !== 'the' && next1 !== 'a' && next1 !== 'bed' && next1 !== 'time') {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: prev1 + ' in ' + next1,
                                suggestions: ['at'], reason: 'Skill/ability uses "' + prev1 + ' at ' + next1 + '"'
                            });
                        }
                        if ((prev1 === 'stare' || prev1 === 'staring' || prev1 === 'stared') && (w === 'in' || w === 'on')) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: prev1 + ' ' + tok.clean,
                                suggestions: ['at'], reason: '"' + prev1 + '" normally takes "at"'
                            });
                        }
                        if (prev1 === 'welcome' && (w === 'in' || w === 'on')) {
                            issues.push({
                                type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                                raw: tok.raw, clean: tok.clean, phrase: 'welcome ' + tok.clean,
                                suggestions: ['to'], reason: 'Use "welcome to"'
                            });
                        }
                    }

                    if (w === 'to' && (prev1 === 'arrive' || prev1 === 'arrived' || prev1 === 'arriving')) {
                        issues.push({
                            type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean, phrase: prev1 + ' to',
                            suggestions: ['at', 'in'], reason: '"' + prev1 + '" uses "at" or "in" (not "to")'
                        });
                    }
                    if (w === 'with' && prev1 === 'married') {
                        issues.push({
                            type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean, phrase: 'married with',
                            suggestions: ['to'], reason: 'Use "married to"'
                        });
                    }
                    if (w === 'from' && prev1 === 'afraid') {
                        issues.push({
                            type: 'prep', lineIdx: lineIdx, wordIdx: tok.wordIdx,
                            raw: tok.raw, clean: tok.clean, phrase: 'afraid from',
                            suggestions: ['of'], reason: 'Use "afraid of"'
                        });
                    }
                });
            });

            return issues;
        }
    };

    /* =====================================================================
       GLOBAL EXPOSURE
       ===================================================================== */
    global.SYNTH_WORDS = VOCABULARY;
    global.SynthCadenceEngine = CadenceEngine;
    global.SynthSpellEngine = SpellEngine;

})(typeof window !== 'undefined' ? window : this);

