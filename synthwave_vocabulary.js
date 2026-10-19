/**
 * =====================================================================
 * SYNTHWAVE VOCABULARY & CADENCE ENGINE
 * =====================================================================
 * Standalone IIFE module — works offline with file:// URLs (no server needed).
 * Exposes window.SYNTH_WORDS and window.SynthCadenceEngine.
 */
(function(global) {
    'use strict';

    const VOCABULARY = [
        /* =============================================================
           1. NOUNS (Substantives & Concrete Synth Imagery)
           ============================================================= */
        // /aɪt/ family (night, light, etc.)
        { word: "night", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "light", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "sight", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "flight", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "height", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪt/" },
        { word: "midnight", pos: "noun", type: "2-syll, stress-final", rhythm: "♩ ♩–", rime: "/aɪt/" },
        { word: "twilight", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪt/" },
        { word: "streetlights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "headlights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "taillights", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪts/" },
        { word: "skylight", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♪", rime: "/aɪt/" },

        // /eɪz/ family (haze, days, etc.)
        { word: "haze", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "days", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "rays", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "phase", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },
        { word: "maze", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪz/" },

        // /eɪd/ family (arcade, shade, blade)
        { word: "arcade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪd/" },
        { word: "shade", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪd/" },
        { word: "blade", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/eɪd/" },
        { word: "cascade", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪd/" },

        // /oʊm/ family (chrome, home)
        { word: "chrome", pos: "noun", type: "mono, concrete", rhythm: "♩ / ♩–", rime: "/oʊm/" },
        { word: "home", pos: "noun", type: "mono, content", rhythm: "♩ / ♩–", rime: "/oʊm/" },
        { word: "dome", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/oʊm/" },

        // /æs/ and /æst/ family (glass, overpass, past)
        { word: "glass", pos: "noun", type: "mono, concrete", rhythm: "♩ / ♩–", rime: "/æs/" },
        { word: "pass", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/æs/" },
        { word: "overpass", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/æs/" },
        { word: "underpass", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/æs/" },

        // /eɪn/ family (rain, lane, highway)
        { word: "rain", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "lane", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "vein", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "chain", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },
        { word: "plane", pos: "noun", type: "mono, concrete", rhythm: "♩–", rime: "/eɪn/" },

        // /aɪn/ family (line, coastline, skyline, shine)
        { word: "line", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪn/" },
        { word: "coastline", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪn/" },
        { word: "skyline", pos: "noun", type: "2-syll, compound", rhythm: "♩ ♩–", rime: "/aɪn/" },
        { word: "sign", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪn/" },
        { word: "design", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪn/" },

        // /iːm/ family (dream, beam)
        { word: "dream", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "beam", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "stream", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },
        { word: "gleam", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/iːm/" },

        // /iːt/ family (street, beat)
        { word: "street", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },
        { word: "beat", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },
        { word: "heat", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/iːt/" },

        // /ɜːrn/ family (burn, turn)
        { word: "burn", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "turn", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɜːrn/" },

        // /aɪv/ & /aɪvər/ family (drive, driver)
        { word: "drive", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/aɪv/" },
        { word: "driver", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪvər/" },
        { word: "rider", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪdər/" },

        // /ɛt/ family (silhouette, cassette, reset)
        { word: "silhouette", pos: "noun", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛt/" },
        { word: "cassette", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛt/" },
        { word: "reset", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/ɛt/" },
        { word: "sunset", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛt/" },

        // Hardware, Audio & Digital Nouns
        { word: "grid", pos: "noun", type: "mono, concrete", rhythm: "♩", rime: "/ɪd/" },
        { word: "laser", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪzər/" },
        { word: "radar", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪdɑːr/" },
        { word: "neon", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːɒn/" },
        { word: "highway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪweɪ/" },
        { word: "freeway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːweɪ/" },
        { word: "runway", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ʌnweɪ/" },
        { word: "shadows", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ædoʊz/" },
        { word: "memory", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/əri/" },
        { word: "horizon", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/aɪzən/" },
        { word: "electric", pos: "noun", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛktrɪk/" },
        { word: "sound", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "ground", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aʊnd/" },
        { word: "wire", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪər/" },
        { word: "fire", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/aɪər/" },
        { word: "desire", pos: "noun", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪər/" },
        { word: "engine", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛndʒɪn/" },
        { word: "turbo", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrboʊ/" },
        { word: "circuit", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɜːrkɪt/" },
        { word: "speedometer", pos: "noun", type: "4-syll, stress-medial", rhythm: "♪ ♩ ♪ ♪", rime: "/ɒmɪtər/" },
        { word: "dashboard", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æʃbɔːrd/" },
        { word: "matrix", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪtrɪks/" },
        { word: "pixel", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪksəl/" },
        { word: "vector", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛktər/" },
        { word: "signal", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪɡnəl/" },
        { word: "radio", pos: "noun", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/eɪdioʊ/" },
        { word: "static", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ætɪk/" },
        { word: "pulse", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ʌls/" },
        { word: "heart", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/ɑːrt/" },
        { word: "spark", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "dark", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "city", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪti/" },
        { word: "asphalt", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/æsfɔːlt/" },
        { word: "glitch", pos: "noun", type: "mono, content", rhythm: "♩", rime: "/ɪtʃ/" },
        { word: "dial", pos: "noun", type: "mono / 2-syll", rhythm: "♩", rime: "/aɪəl/" },
        { word: "needle", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/iːdəl/" },
        { word: "mirror", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɪrər/" },
        { word: "stranger", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪndʒər/" },
        { word: "danger", pos: "noun", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪndʒər/" },
        { word: "ghost", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "coast", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "post", pos: "noun", type: "mono, content", rhythm: "♩–", rime: "/oʊst/" },
        { word: "C-R-T", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/siː ɑːr tiː/" },
        { word: "F-M", pos: "noun", type: "letter runs", rhythm: "♪ ♩", rime: "/ɛf ɛm/" },
        { word: "B-P-M", pos: "noun", type: "letter runs", rhythm: "♬ ♬ ♬", rime: "/biː piː ɛm/" },

        /* =============================================================
           2. VERBS (Driving Kinetics, State, & Synthesis)
           ============================================================= */
        // Monosyllable Action
        { word: "bleed", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːd/" },
        { word: "speed", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/iːd/" },
        { word: "drive", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪv/" },
        { word: "burn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "turn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "yearn", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɜːrn/" },
        { word: "glow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "flow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "slow", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊ/" },
        { word: "race", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "chase", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "trace", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪs/" },
        { word: "run", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ʌn/" },
        { word: "spin", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪn/" },
        { word: "drift", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪft/" },
        { word: "shift", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɪft/" },
        { word: "break", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪk/" },
        { word: "wake", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/eɪk/" },
        { word: "glide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "slide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "ride", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "hide", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/aɪd/" },
        { word: "shine", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/aɪn/" },
        { word: "fade", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/eɪd/" },
        { word: "gone", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/ɔːn/" },
        { word: "lost", pos: "verb", type: "line-final verb", rhythm: "♩–", rime: "/ɒst/" },
        { word: "fall", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɔːl/" },
        { word: "call", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/ɔːl/" },
        { word: "hold", pos: "verb", type: "mono, action", rhythm: "♩", rime: "/oʊld/" },

        // Monosyllable State
        { word: "be", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iː/" },
        { word: "see", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iː/" },
        { word: "seem", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːm/" },
        { word: "feel", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːl/" },
        { word: "heal", pos: "verb", type: "mono, state", rhythm: "♪", rime: "/iːl/" },

        // 2-Syllable Participial / Initial Stress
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

        // 2-Syllable Stress-Final
        { word: "survive", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪv/" },
        { word: "revive", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪv/" },
        { word: "rewind", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "unwind", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "ignite", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪt/" },
        { word: "escape", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪp/" },
        { word: "erase", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/eɪs/" },
        { word: "become", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ʌm/" },
        { word: "collide", pos: "verb", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪd/" },

        // 3-Syllable Verbs
        { word: "remember", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛmbər/" },
        { word: "surrender", pos: "verb", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛndər/" },
        { word: "disappear", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɪr/" },
        { word: "reconnect", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛkt/" },
        { word: "disconnect", pos: "verb", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩–", rime: "/ɛkt/" },

        // Aux / Modal
        { word: "can't", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ænt/" },
        { word: "won't", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/oʊnt/" },
        { word: "will", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ɪl/" },
        { word: "must", pos: "verb", type: "aux / modal", rhythm: "♪ / ♬", rime: "/ʌst/" },

        /* =============================================================
           3. ADJECTIVES (Neon Hues, Cold Textures, & Nostalgia)
           ============================================================= */
        // Monosyllable
        { word: "bright", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪt/" },
        { word: "white", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪt/" },
        { word: "cold", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "old", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "bold", pos: "adj", type: "mono", rhythm: "♩", rime: "/oʊld/" },
        { word: "dark", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "stark", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɑːrk/" },
        { word: "fast", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "past", pos: "adj", type: "mono", rhythm: "♩", rime: "/æst/" },
        { word: "deep", pos: "adj", type: "mono", rhythm: "♩", rime: "/iːp/" },
        { word: "blind", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪnd/" },
        { word: "wild", pos: "adj", type: "mono", rhythm: "♩", rime: "/aɪld/" },
        { word: "red", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɛd/" },
        { word: "dead", pos: "adj", type: "mono", rhythm: "♩", rime: "/ɛd/" },
        { word: "blue", pos: "adj", type: "mono", rhythm: "♩", rime: "/uː/" },
        { word: "true", pos: "adj", type: "mono", rhythm: "♩", rime: "/uː/" },
        { word: "pure", pos: "adj", type: "mono", rhythm: "♩", rime: "/jʊər/" },

        // 2-Syllable Stress-Initial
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
        { word: "golden", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊldən/" },
        { word: "restless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛstləs/" },
        { word: "timeless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪmləs/" },
        { word: "weightless", pos: "adj", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/eɪtləs/" },

        // 2-Syllable Stress-Final
        { word: "alone", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/oʊn/" },
        { word: "alive", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/aɪv/" },
        { word: "unknown", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/oʊn/" },
        { word: "astray", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪ/" },
        { word: "afraid", pos: "adj", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪd/" },

        // 3-Syllable Adjectives
        { word: "digital", pos: "adj", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ɪdʒɪtəl/" },
        { word: "synthetic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛtɪk/" },
        { word: "magnetic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛtɪk/" },
        { word: "electric", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛktrɪk/" },
        { word: "romantic", pos: "adj", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/æntɪk/" },
        { word: "incomplete", pos: "adj", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩", rime: "/iːt/" },
        { word: "overdue", pos: "adj", type: "3-syll, stress-final", rhythm: "♪ ♪ ♩", rime: "/uː/" },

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
        { word: "never", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛvər/" },
        { word: "ever", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɛvər/" },
        { word: "slowly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/oʊli/" },
        { word: "blindly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪndli/" },
        { word: "wildly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/aɪldli/" },
        { word: "softly", pos: "adv", type: "2-syll, stress-initial", rhythm: "♩ ♪", rime: "/ɒftli/" },
        { word: "away", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/eɪ/" },
        { word: "again", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ɛn/" },
        { word: "tonight", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩–", rime: "/aɪt/" },
        { word: "ahead", pos: "adv", type: "2-syll, stress-final", rhythm: "♪ ♩", rime: "/ɛd/" },
        { word: "forever", pos: "adv", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛvər/" },
        { word: "together", pos: "adv", type: "3-syll, stress-medial", rhythm: "♪ ♩ ♪", rime: "/ɛðər/" },
        { word: "suddenly", pos: "adv", type: "3-syll, stress-initial", rhythm: "♩ ♪ ♪", rime: "/ʌdənli/" },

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
        { word: "something", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌmθɪŋ/" },
        { word: "nothing", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌθɪŋ/" },
        { word: "someone", pos: "pron", type: "indefinite", rhythm: "♩ ♪", rime: "/ʌmwʌn/" },
        { word: "anyone", pos: "pron", type: "indefinite", rhythm: "♩ ♪ ♪", rime: "/ɛniwʌn/" },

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
        { word: "through", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/uː/" },
        { word: "past", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/æst/" },
        { word: "down", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/aʊn/" },
        { word: "up", pos: "prep", type: "mono (motion)", rhythm: "♪", rime: "/ʌp/" },
        { word: "off", pos: "prep", type: "mono (motion)", rhythm: "♪ / ♩", rime: "/ɒf/" },
        { word: "out", pos: "prep", type: "mono (motion)", rhythm: "♩", rime: "/aʊt/" },
        { word: "into", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɪntuː/" },
        { word: "onto", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɒntuː/" },
        { word: "before", pos: "prep", type: "two-syllable", rhythm: "♪ ♩", rime: "/ɔːr/" },
        { word: "under", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/ʌndər/" },
        { word: "over", pos: "prep", type: "two-syllable", rhythm: "♩ ♪", rime: "/oʊvər/" },
        { word: "behind", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/aɪnd/" },
        { word: "beyond", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/ɒnd/" },
        { word: "beneath", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/iːθ/" },
        { word: "without", pos: "prep", type: "two-syllable", rhythm: "♪ ♩–", rime: "/aʊt/" },

        /* =============================================================
           8. CONJUNCTIONS (Coordinating & Metric Connectors)
           ============================================================= */
        { word: "and", pos: "conj", type: "coordinating", rhythm: "♪ / ♬", rime: "/ænd/" },
        { word: "but", pos: "conj", type: "coordinating", rhythm: "♪ / ♬", rime: "/ʌt/" },
        { word: "or", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɔːr/" },
        { word: "nor", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɔːr/" },
        { word: "so", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/oʊ/" },
        { word: "yet", pos: "conj", type: "coordinating", rhythm: "♪", rime: "/ɛt/" },
        { word: "as", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/æz/" },
        { word: "when", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɛn/" },
        { word: "while", pos: "conj", type: "subordinating", rhythm: "♩", rime: "/aɪl/" },
        { word: "till", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɪl/" },
        { word: "though", pos: "conj", type: "subordinating", rhythm: "♪ / ♩", rime: "/oʊ/" },
        { word: "'cause", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɔːz/" },
        { word: "if", pos: "conj", type: "subordinating", rhythm: "♪", rime: "/ɪf/" }
    ];

    /* =====================================================================
       SYNTH CADENCE & INTERLINEAR ENGINE (HELPERS & LOOKUPS)
       ===================================================================== */
    const CadenceEngine = {
        /**
         * Returns the full array of synthwave vocabulary.
         */
        getAllWords: function() {
            return VOCABULARY;
        },

        /**
         * Look up a word object by string (case-insensitive, trims punctuation).
         */
        findWord: function(rawWord) {
            if (!rawWord) return null;
            const clean = rawWord.toLowerCase().replace(/[^a-z0-9'\-]/g, '');
            return VOCABULARY.find(function(item) {
                return item.word.toLowerCase() === clean;
            }) || null;
        },

        /**
         * Get the IPA rime for a word token.
         */
        getWordRime: function(rawWord) {
            const entry = this.findWord(rawWord);
            return entry ? entry.rime : '–';
        },

        /**
         * Get the rhythm metric notation (e.g. ♩–, ♩, ♪) for a word token.
         */
        getWordRhythm: function(rawWord) {
            const entry = this.findWord(rawWord);
            return entry ? entry.rhythm : '–';
        },

        /**
         * Filter vocabulary by part of speech, rhythm pattern, rhyme, and search query.
         */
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

        /**
         * Find substitute words with identical or related cadence/rhyme attributes.
         */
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

        /**
         * HTML Escaping helper.
         */
        escapeHtml: function(text) {
            return String(text)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        },

        /**
         * Generate interlinear HTML with support for BOTH Rimes and Rhythms under each word!
         * Reacts to CSS visibility classes: .hide-rhymes and .hide-rhythms on document.body.
         */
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
       GLOBAL EXPOSURE (Works on Window or Node/CommonJS environments)
       ===================================================================== */
    global.SYNTH_WORDS = VOCABULARY;
    global.SynthCadenceEngine = CadenceEngine;

})(typeof window !== 'undefined' ? window : this);