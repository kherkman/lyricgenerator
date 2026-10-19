/**
 * =====================================================================
 * SYNTHWAVE MASTER LINE POOL & SMART CADENCE MUTATOR
 * =====================================================================
 * Standalone IIFE module — works offline with file:// URLs (no server needed).
 * Exposes window.SYNTH_LINE_POOL and window.SynthLineEngine.
 * 
 * Features:
 *  - Massive section line pools (Verse, Chorus, Bridge, Outro).
 *  - Smart Word Mutator: Replaces random content words with metrically &
 *    grammatically compatible terms from window.SynthCadenceEngine /
 *    window.SYNTH_WORDS (or built-in thematic fallback) while preserving
 *    end-of-line rhyme families, casing, and punctuation.
 */
(function(global) {
    'use strict';

    /* =================================================================
       1. EXPANDED MASTER LINE POOL BY SECTION
       ================================================================= */
    const LINE_POOL = {
        verse: [
            // Midnight Driving & Highway Themes
            "Midnight chrome through the haze of the night",
            "Cold red laser cut through the lost light",
            "We drive fast down the neon arcade",
            "Chasing shadows till memories fade",
            "Digital rain on the asphalt glass",
            "Engines whisper past the overpass",
            "Broken streetlights ignite the dark",
            "Two lost drivers without a spark",
            "Electric pulse in the static air",
            "City skyline glows without a care",
            "Cassette rewinding, static in my ear",
            "The radar sweeps but you are never here",
            "Out on the coastline the highway turns cold",
            "A lonely story that was never told",
            "Reflections bleed in the rearview mirror",
            "Each distant mile makes the danger clearer",
            "Twin turbochargers breathing in the night",
            "Vector headlights cutting through the white",
            "Down empty boulevards we drift alone",
            "Tires screaming on the darkened stone",
            "Needle trembling past a hundred miles",
            "Dashboard glowing in synthetic styles",
            "FM dial hunting for a phantom sound",
            "Ghost cruiser rolling over frozen ground",
            "The coastal highway stretches into space",
            "Rain on the windshield traces on your face",
            "Red brake lights bleeding in the misty rain",
            "Chasing an echo down an endless lane",
            "High beam flickering on broken lines",
            "Passing abandoned retro neon signs",

            // Cyberpunk & Hardware Themes
            "C-R-T monitor humming in the room",
            "Phosphor green rising through the midnight gloom",
            "Magnetic tape unwinding on the floor",
            "A forgotten shadow by the studio door",
            "Dial-up tone crying to the satellite",
            "Copper wires glowing in ultraviolet light",
            "Analog synthesizers warm and deep",
            "Playing the chords we promised we would keep",
            "Vector graphics mapped onto the dark",
            "A silent processor without a spark",
            "Silicon valley drowned in purple rain",
            "Rewind the memory to numb the pain",
            "Telemetry transmitting out to sea",
            "Searching for coordinates of you and me",
            "Static discharge crackles through the wire",
            "Synthetic heartbeat burning with desire"
        ],

        chorus: [
            // Anthemic Climax & High Energy Hooks
            "Electric horizon, call out my name",
            "Burning the wires, forgotten in flame",
            "Alive in the rhythm, alone in the sound",
            "Streetlights are falling on digital ground",
            "Hold to the chrome, don't let it fade",
            "Lost in the glow of the midnight arcade",
            "Radio signal cuts through the night",
            "Driving into the ultraviolet light",
            "Shadows collide in the neon haze",
            "Rewind the tape to the golden days",
            "Running together, forever alive",
            "Through the electric pulse of the drive",
            "We own the speed, we own the sound",
            "Tear up the asphalt, lift off the ground",
            "Light up the skyline with violet fire",
            "Fueled by a digital, reckless desire",
            "Never look back to the world we betrayed",
            "Dying to live in this neon arcade",
            "Surrender the wheel to the speed of the night",
            "Vanishing into the ultraviolet light",
            "One final heartbeat, one last design",
            "Crossing forever the borderline",
            "Outrun the sunrise, outrun the pain",
            "Nothing but thunder and purple rain",
            "Echoing through the synthetic haze",
            "Burning the countdown of golden days",
            "Higher and faster the frequencies climb",
            "Lost in the circuitry, frozen in time",
            "The bassline pounds like an engine scream",
            "Living inside an electronic dream"
        ],

        bridge: [
            // Mood Shifts, Introspection & Arpeggios
            "C-R-T flickers, the frequency dies",
            "No road ahead under violet skies",
            "We can't slow down, we are overdue",
            "Just a lonely ghost chasing after you",
            "Drop down a gear, let the turbo scream",
            "Living inside a synthetic dream",
            "Before the sunrise burns all away",
            "We own the dark and deny the day",
            "The arpeggiator repeats the motif",
            "A temporary speed for a permanent grief",
            "Breathe in the ozone, let the clutch slip slow",
            "Nowhere to run and nowhere to go",
            "Tape saturation on every breath",
            "Dancing between the velocity and death",
            "The radar is silent, the sky turns to slate",
            "Locked in a spiral with digital fate",
            "Kill the headlights and let intuition steer",
            "Everything vanished that we once held dear",
            "Static fills up what we left unsaid",
            "Only the red line remains ahead"
        ],

        outro: [
            // Fading Cadence & Echoing Finality
            "Fade out slow into digital light",
            "Midnight chrome... lost in the night",
            "Neon... neon... fading away",
            "Never coming back... just drive",
            "Into the grid... into the rain",
            "Rewind the pulse... forget the pain",
            "Chrome and glass... running fast",
            "Only the memory will last",
            "Signals decay in the morning air",
            "Look in the mirror, nobody there",
            "End of the tape, hear the leader click",
            "Flicker out slowly, neon wick",
            "Highway dissolving in dawn's cold blue",
            "Just an echo... calling for you",
            "Zero velocity, engines die down",
            "Ghost of the driver leaves the town",
            "Fade into static... fade into white",
            "The last cassette of the summer night"
        ]
    };

    /* =================================================================
       2. BUILT-IN FALLBACK LEXICON (Used if Vocabulary Engine is offline)
       ================================================================= */
    const THEMATIC_REPLACEMENTS = {
        // Nouns
        "night": ["light", "sight", "flight", "haze", "void", "dark", "grid"],
        "light": ["night", "sight", "glow", "beam", "ray", "white"],
        "chrome": ["glass", "rain", "steel", "grid", "mesh", "frame"],
        "glass": ["chrome", "rain", "asphalt", "steel", "ice"],
        "haze": ["mist", "days", "rays", "fog", "smoke", "shade"],
        "arcade": ["cascade", "parade", "facade", "highway", "runway"],
        "shadows": ["echoes", "drivers", "lasers", "phantoms", "mirrors"],
        "rain": ["lane", "drain", "vein", "mist", "storm", "frost"],
        "asphalt": ["concrete", "highway", "freeway", "roadway"],
        "driver": ["rider", "cruiser", "racer", "drifter", "stranger"],
        "drivers": ["riders", "cruisers", "racers", "drifters", "strangers"],
        "engine": ["motor", "turbo", "pulse", "chassis"],
        "engines": ["motors", "turbos", "signals", "circuits"],
        "heartbeat": ["bassline", "frequency", "pulse", "rhythm"],
        "streetlights": ["headlights", "taillights", "skylights", "lasers"],
        "coastline": ["skyline", "borderline", "highway"],
        "tape": ["wire", "film", "code", "reel"],
        "memory": ["frequency", "telemetry", "illusion", "obsession"],
        "frequencies": ["velocities", "trajectories", "harmonics"],

        // Verbs
        "drive": ["ride", "race", "drift", "cruise", "glide", "speed"],
        "burn": ["turn", "glow", "bleed", "fade", "ignite", "flare"],
        "burning": ["turning", "bleeding", "glowing", "fading", "racing"],
        "fade": ["fall", "turn", "glide", "drop", "drift", "break"],
        "chasing": ["tracking", "hunting", "following", "seeking"],
        "ignite": ["unwind", "rewind", "survive", "revive", "collide"],
        "surrender": ["abandon", "remember", "discover", "extinguish"],
        "screaming": ["roaring", "howling", "crying", "surging"],

        // Adjectives
        "cold": ["dark", "deep", "sharp", "pure", "frozen", "hollow"],
        "dark": ["cold", "deep", "blind", "wild", "stark", "black"],
        "fast": ["swift", "hard", "wild", "past", "quick"],
        "bright": ["white", "hot", "fierce", "sharp", "pale"],
        "broken": ["frozen", "shattered", "distant", "restless"],
        "lonely": ["distant", "hollow", "silent", "timeless", "restless"],
        "electric": ["synthetic", "magnetic", "digital", "romantic"],
        "digital": ["analog", "synthetic", "electric", "magnetic"],
        "ultraviolet": ["violet", "crimson", "golden", "amber", "neon"]
    };

    /* =================================================================
       3. SMART MUTATOR ENGINE
       ================================================================= */
    const Mutator = {
        /**
         * Cleans word of punctuation for lookup.
         */
        cleanWord: function(str) {
            return str.toLowerCase().replace(/[^a-z0-9'\-]/g, '');
        },

        /**
         * Finds a smart replacement for a target word.
         * Prioritizes window.SynthCadenceEngine / window.SYNTH_WORDS if available:
         *  - If end-of-line: strictly selects words sharing identical IPA rimes (/aɪt/, /eɪd/, etc.)
         *  - If internal: selects words sharing the same Part of Speech (POS) & rhythmic weight.
         * Falls back to built-in thematic substitutions if engine is unavailable.
         */
        findSubstitute: function(rawWord, isEndWord) {
            const clean = this.cleanWord(rawWord);
            if (!clean || clean.length < 3) return null;

            // Strategy A: Query external SynthCadenceEngine / SYNTH_WORDS
            if (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.findWord === 'function') {
                const entry = global.SynthCadenceEngine.findWord(clean);
                if (entry) {
                    const vocab = global.SynthCadenceEngine.getAllWords();

                    if (isEndWord && entry.rime && entry.rime !== '–') {
                        // Match line-end rhyme family exactly to preserve poetic cadence
                        const rhymeMatches = vocab.filter(function(w) {
                            return w.rime === entry.rime && w.word.toLowerCase() !== clean;
                        });
                        if (rhymeMatches.length > 0) {
                            return rhymeMatches[Math.floor(Math.random() * rhymeMatches.length)].word;
                        }
                    } else if (!isEndWord && entry.pos) {
                        // Match internal POS & rhythm
                        const posMatches = vocab.filter(function(w) {
                            const samePos = (w.pos === entry.pos);
                            const rhythmMatch = (w.rhythm === entry.rhythm || w.type === entry.type);
                            return samePos && rhythmMatch && w.word.toLowerCase() !== clean;
                        });
                        if (posMatches.length > 0) {
                            return posMatches[Math.floor(Math.random() * posMatches.length)].word;
                        }

                        // Relaxed POS fallback
                        const fallbackPos = vocab.filter(function(w) {
                            return w.pos === entry.pos && w.word.toLowerCase() !== clean;
                        });
                        if (fallbackPos.length > 0) {
                            return fallbackPos[Math.floor(Math.random() * fallbackPos.length)].word;
                        }
                    }
                }
            }

            // Strategy B: Built-in thematic replacements fallback
            if (THEMATIC_REPLACEMENTS[clean]) {
                const choices = THEMATIC_REPLACEMENTS[clean];
                return choices[Math.floor(Math.random() * choices.length)];
            }

            return null;
        },

        /**
         * Smartly mutates 1 or 2 replaceable words in a raw line before display.
         * Preserves capitalization, punctuation, and end-rhyme harmony.
         */
        mutateLine: function(lineText, options) {
            if (!lineText || typeof lineText !== 'string') return lineText;
            options = options || {};

            const chance = (typeof options.chance === 'number') ? options.chance : 0.75;
            if (Math.random() > chance) {
                return lineText; // Leave untouched for natural variety
            }

            const words = lineText.trim().split(/\s+/);
            if (words.length <= 3) return lineText;

            // Blacklist of light grammatical words that should never mutate
            const skipWords = [
                "the", "a", "an", "and", "but", "in", "on", "to", "for", "of", "with",
                "from", "by", "is", "are", "was", "were", "be", "been", "my", "your",
                "our", "their", "this", "that", "it", "we", "they", "you", "i"
            ];

            const candidates = [];
            for (let i = 0; i < words.length; i++) {
                const clean = this.cleanWord(words[i]);
                if (clean.length >= 3 && skipWords.indexOf(clean) === -1) {
                    candidates.push({
                        index: i,
                        raw: words[i],
                        clean: clean,
                        isEndWord: (i === words.length - 1)
                    });
                }
            }

            if (candidates.length === 0) return lineText;

            // Pick 1 or 2 candidate words to mutate
            const numMutations = Math.min(candidates.length, Math.random() < 0.65 ? 1 : 2);
            const shuffled = candidates.slice().sort(function() { return 0.5 - Math.random(); });
            const selected = shuffled.slice(0, numMutations);

            selected.forEach(item => {
                const sub = this.findSubstitute(item.raw, item.isEndWord);
                if (sub && sub.toLowerCase() !== item.clean.toLowerCase()) {
                    let formatted = sub;

                    // Match leading capitalization
                    if (/^[A-Z]/.test(item.raw)) {
                        formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
                    }

                    // Preserve leading/trailing punctuation (commas, quotes, ellipses, dashes)
                    const leadingPunct = item.raw.match(/^[^a-zA-Z0-9]+/);
                    const trailingPunct = item.raw.match(/[^a-zA-Z0-9]+$/);

                    words[item.index] = (leadingPunct ? leadingPunct[0] : '') +
                                       formatted +
                                       (trailingPunct ? trailingPunct[0] : '');
                }
            });

            return words.join(' ');
        }
    };

    /* =================================================================
       4. PUBLIC LINE ENGINE API
       ================================================================= */
    const SynthLineEngine = {
        /**
         * Get a single random line from a section pool, mutated dynamically.
         * @param {string} sectionType - 'verse', 'chorus', 'bridge', or 'outro'.
         * @param {object} [options] - { mutate: true, chance: 0.85 }
         */
        getLine: function(sectionType, options) {
            options = options || {};
            const pool = LINE_POOL[sectionType] || LINE_POOL.verse;
            const rawLine = pool[Math.floor(Math.random() * pool.length)];

            if (options.mutate === false) {
                return rawLine;
            }
            return Mutator.mutateLine(rawLine, options);
        },

        /**
         * Get an entire section (default 4 lines), where each line is smartly mutated.
         * @param {string} sectionType - 'verse', 'chorus', 'bridge', or 'outro'.
         * @param {number} [count=4] - Number of lines.
         * @param {object} [options] - Options passed to mutator.
         */
        getSectionLines: function(sectionType, count, options) {
            count = count || 4;
            const pool = (LINE_POOL[sectionType] || LINE_POOL.verse).slice();
            const shuffled = pool.sort(function() { return 0.5 - Math.random(); });
            const chosen = shuffled.slice(0, count);

            const self = this;
            return chosen.map(function(line) {
                return (options && options.mutate === false) ? line : Mutator.mutateLine(line, options);
            });
        },

        /**
         * Directly mutate any arbitrary line of text.
         */
        mutateLine: function(text, options) {
            return Mutator.mutateLine(text, options);
        },

        /**
         * Returns the raw line pool object.
         */
        getRawPool: function() {
            return LINE_POOL;
        }
    };

    /* =================================================================
       5. GLOBAL EXPOSURE (Works on Window or Node/CommonJS environments)
       ================================================================= */
    global.SYNTH_LINE_POOL = LINE_POOL;
    global.SynthLineEngine = SynthLineEngine;

})(typeof window !== 'undefined' ? window : this);