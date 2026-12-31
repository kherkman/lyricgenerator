/**
 * =====================================================================
 * SYNTHWAVE MASTER LINE POOL & SMART CADENCE MUTATOR (EXPANDED EDITION)
 * =====================================================================
 * Standalone IIFE module — works offline with file:// URLs (no server needed).
 * Exposes window.SYNTH_LINE_POOL and window.SynthLineEngine.
 *
 * Features:
 *  - Greatly expanded section line pools (Verse: 100, Chorus: 70, Bridge: 50, Outro: 44).
 *  - Unbiased Fisher-Yates shuffle + history tracking so Line 1 always regenerates fresh.
 *  - Diverse AAAA and ABAB section generation matching rhythm & IPA rhyme without
 *    cloning Line 1's sentence structure or repeating end-rhyme words.
 */
(function(global) {
    'use strict';

    /* =================================================================
       1. GREATLY EXPANDED MASTER LINE POOL BY SECTION (264 LINES)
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
            "Turbo whining down the empty interstate",
            "Octane burning as we cross the county line",
            "Silver mercury reflecting on the hood",
            "Tachometer climbing past the crimson red",
            "Pistons pounding through the heavy summer heat",
            "Headlights carving tunnels in the midnight mist",
            "Shattered glass is sparkling on the wet concrete",
            "Blacktop stretching out beneath a velvet sky",
            "Cruising solo down the golden coastal lane",
            "Tailpipes glowing orange in the pouring rain",
            "Leather gloves are gripping tight onto the wheel",
            "Engine roaring like a phantom in the night",
            "Exit signs are fading quickly out of sight",
            "Sparks are flying underneath the steel frame",
            "Shadow racing with the echo of my name",
            "Wipers sweeping off the neon from the glass",
            "Shadows stretching long across the overpass",
            "Highways glisten under broken neon signs",
            "Speeding past the flickering horizon lines",

            // Neon City, Rain & Arcade Themes
            "Magenta neon dripping down the alley wall",
            "Cyan storefronts flicker when the shadows fall",
            "Quarter tokens clatter in the dark arcade",
            "Neon letters glowing in the phosphor shade",
            "Raindrops dancing on the rooftops down below",
            "Every puddle mirrors back the city glow",
            "Subway rumble shakes the concrete at my feet",
            "Steam is rising from the grates along the street",
            "Holograms are floating through the misty haze",
            "Mirrors multiply the golden laser rays",
            "Sirens wailing far across the harbor bay",
            "Midnight slowly washes all the rust away",
            "Midnight static whispers on the radio",
            "Chasing silver shadows everywhere we go",

            // Cyberpunk, Mainframe & Analog Hardware Themes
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
            "Synthetic heartbeat burning with desire",
            "Cathode tube is warming up inside the dark",
            "Voltage spiking till the wires throw a spark",
            "Mainframe humming with a cold electric hum",
            "Binary whispers tell me what we will become",
            "Oscillators drifting slightly out of tune",
            "Analog waveforms glowing underneath the moon",
            "Equalizer bars are climbing up the screen",
            "Reverb washing over every silent scene",
            "Distortion pedals bleeding into stereo",
            "Tape deck spinning softly as the hours go",
            "Keyboard keys are shining under violet light",
            "Circuit boards are pulsing through the silent night",
            "Terminal cursor blinking on the monochrome",
            "Signal packets racing back to find their home",

            // Cosmic, Orbit & Starlight Themes
            "Starlight drifting down across the cosmic space",
            "Comet burning silver streaks without a trace",
            "Orbiting the planet in a crystal dome",
            "Radio beams are calling from a distant home",
            "Nebula colors swirling in the deep blue",
            "Moonlight painting silver lines along the coast",
            "Satellite drifting like a pale electric ghost"
        ],

        chorus: [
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
            "Living inside an electronic dream",
            "Accelerate into the burning neon night",
            "Chasing every starlight beam until the light",
            "Hold onto the fever of the neon glow",
            "Let the analog electric engines flow",
            "Dancing in the laser beam, we feel alive",
            "Nothing stops the thunder of our midnight drive",
            "We are chasing comets in the open sky",
            "Hear the turbo screaming as the miles fly",
            "Turn the stereo up loud and let it roar",
            "Leave the broken yesterday behind the door",
            "Resonate together on a single beat",
            "Feel the rhythm rising through the burning street",
            "Every memory is painted on the chrome",
            "Follow every frequency to take us home",
            "Synthesizers shimmer in the pouring rain",
            "Washing every shadow from the endless lane",
            "We belong to midnight and the violet flame",
            "Carving out a legend without fear or shame",
            "Spin the golden cassette till the morning rays",
            "Lost inside the magic of our retro days",
            "Illuminate the darkness with a silver beam",
            "Wide awake and living in a neon dream",
            "Run across the skyline till we touch the stars",
            "Racing through the galaxies in silver cars",
            "Never let the signal fade into the gray",
            "Ride the sonic skyline to a brighter day",
            "Sub-bass hitting harder than a summer storm",
            "Analog distortion keeping shadows warm",
            "Burn across the freeway till the stars ignite",
            "Swallow up the highway in the dead of night",
            "Voltage running wildly through our tangled veins",
            "Dancing in the thunder of the summer rains",
            "Shatter every limit, break the final chain",
            "Chasing ultraviolet light through wind and rain",
            "Raise the faders higher, let the chorus shine",
            "We are burning brighter past the borderline",
            "Hearts are beating faster than the speed of sound",
            "Lost inside the static that we never found",
            "Turn the headlights upward to the velvet sky",
            "We will live forever, never say goodbye"
        ],

        bridge: [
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
            "Only the red line remains ahead",
            "System overheating, watch the needles climb",
            "Frozen in a bubble outside mortal time",
            "Every single circuit starts to overload",
            "Dancing on the edge of an unwritten code",
            "Eclipse is slowly creeping across the sky",
            "Whisper to the darkness, never say goodbye",
            "Filter sweeping upward with a hollow sigh",
            "Watch the violet shooting stars go drifting by",
            "Hold your breath and listen to the static hum",
            "Waiting for the synthesizer beat to come",
            "Reflections on the water start to slowly blur",
            "Chasing down the phantom of the way we were",
            "Mirage upon the asphalt shimmering in heat",
            "Two electric pulses marching to one beat",
            "Shut off all the gauges, fly by intuition",
            "Zero hesitation on this secret mission",
            "Static clears away and leaves a silver moon",
            "Humming out the fragments of a retro tune",
            "Hold on through the turbulence and blinding glare",
            "Floating in the silence of the midnight air",
            "Turn the dial slowly to a phantom station",
            "Lost inside the haze of tape saturation",
            "Breathing in the cold before the circuits fry",
            "Everything is fading underneath the sky",
            "Shadows lengthen softly on the dashboard glass",
            "Moments slip away like headlights as they pass",
            "Waiting for a signal in the quiet night",
            "Searching for a spark to set the dark alight",
            "Clock is ticking backward on the silver screen",
            "Caught between the real and what could have been"
        ],

        outro: [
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
            "The last cassette of the summer night",
            "Engines cooling down beside the empty bay",
            "Golden skyline turning softly into gray",
            "Tape reel spinning slowly to a gentle stop",
            "Counting every star before the curtains drop",
            "Last remaining spark is fading out of view",
            "Echoes of the night are drifting back to you",
            "Dial tone fading softly in the morning haze",
            "Dreaming of the glory of the neon days",
            "Wheels are barely turning on the coastal road",
            "Carrying the memory, a heavy load",
            "Reverb tail dissolving in the quiet room",
            "Shadows gently settling in the violet gloom",
            "Headlights flicker once and then they fade to black",
            "Cruising through the dawn without looking back",
            "Radio silence settles on the coastal line",
            "Everything is glowing in a grand design",
            "Fade into the frequency... fade into the dream",
            "Nothing in the mirror is the way it seems",
            "Last cassette clicks softly in the silent car",
            "Drifting past the city, drifting very far",
            "Neon sign is buzzing in the pouring rain",
            "One last lonely shadow fading down the lane",
            "Moonlight slowly vanishes behind the hill",
            "Turbo dies completely and the night grows still",
            "Silver skyline sleeping under quiet skies",
            "Fade out in the static as the darkness dies"
        ]
    };

    /* =================================================================
       2. EXPANDED BUILT-IN FALLBACK LEXICON
       ================================================================= */
    const THEMATIC_REPLACEMENTS = {
        "night": ["light", "sight", "flight", "height", "midnight"],
        "light": ["night", "sight", "flight", "height", "twilight"],
        "chrome": ["glass", "steel", "silver", "mesh", "frame"],
        "glass": ["chrome", "rain", "asphalt", "steel", "ice", "crystal"],
        "haze": ["mist", "days", "rays", "phase", "maze", "fog"],
        "arcade": ["cascade", "parade", "shade", "blade", "fade"],
        "shadows": ["echoes", "drivers", "lasers", "phantoms", "mirrors", "specters"],
        "rain": ["lane", "drain", "vein", "pain", "plane", "chain"],
        "asphalt": ["concrete", "highway", "freeway", "roadway", "blacktop"],
        "driver": ["rider", "cruiser", "racer", "drifter", "stranger"],
        "drivers": ["riders", "cruisers", "racers", "drifters", "strangers"],
        "engine": ["motor", "turbo", "pulse", "chassis"],
        "engines": ["motors", "turbos", "signals", "circuits"],
        "heartbeat": ["bassline", "frequency", "pulse", "rhythm"],
        "streetlights": ["headlights", "taillights", "skylights", "lasers"],
        "coastline": ["skyline", "borderline", "bassline"],
        "tape": ["wire", "film", "code", "reel", "vinyl"],
        "memory": ["frequency", "telemetry", "illusion", "obsession", "melody"],
        "memories": ["frequencies", "reflections", "harmonics", "illusions"],
        "frequencies": ["velocities", "trajectories", "harmonics"],
        "skyline": ["coastline", "borderline", "highway"],
        "highway": ["freeway", "runway", "roadway", "interstate"],
        "wire": ["fire", "desire", "spire", "cable"],
        "flame": ["name", "frame", "shame", "game"],
        "dream": ["beam", "stream", "gleam", "scream"],
        "moon": ["tune", "noon", "june"],
        "stars": ["cars", "bars", "mars"],
        "spark": ["dark", "stark", "mark", "arc"],
        "dust": ["rust", "gust", "crust"],
        "smoke": ["haze", "fog", "mist", "steam"],
        "synth": ["pulse", "beat", "wave", "signal"],
        "phantom": ["specter", "stranger", "shadow", "ghost"],
        "drive": ["ride", "race", "drift", "cruise", "glide", "speed"],
        "burn": ["turn", "glow", "bleed", "fade", "ignite", "flare"],
        "burning": ["turning", "bleeding", "glowing", "fading", "racing"],
        "fade": ["arcade", "parade", "shade", "blade", "cascade"],
        "chasing": ["tracking", "hunting", "following", "seeking"],
        "ignite": ["unwind", "rewind", "survive", "revive", "collide"],
        "surrender": ["abandon", "remember", "discover", "extinguish"],
        "screaming": ["roaring", "howling", "crying", "surging"],
        "shimmer": ["glimmer", "flicker", "linger", "wander"],
        "pulsing": ["glowing", "beating", "humming", "surging"],
        "cold": ["dark", "deep", "sharp", "pure", "frozen", "hollow"],
        "dark": ["cold", "deep", "blind", "wild", "stark", "black"],
        "fast": ["swift", "hard", "wild", "past", "quick"],
        "bright": ["white", "hot", "fierce", "sharp", "pale"],
        "broken": ["frozen", "shattered", "distant", "restless"],
        "lonely": ["distant", "hollow", "silent", "timeless", "restless"],
        "electric": ["synthetic", "magnetic", "digital", "romantic"],
        "digital": ["analog", "synthetic", "electric", "magnetic"],
        "ultraviolet": ["violet", "crimson", "golden", "amber", "neon"],
        "violet": ["crimson", "scarlet", "cobalt", "silver", "cyan", "magenta"],
        "silver": ["golden", "amber", "velvet", "crystal", "obsidian"]
    };

    const KEEP_FUNCTION_WORDS = new Set([
        "the", "a", "an", "and", "but", "or", "nor", "so", "yet",
        "in", "on", "at", "to", "for", "of", "with", "from", "by", "into", "onto", "upon",
        "across", "along", "underneath", "beside", "beyond", "between", "without", "behind",
        "before", "after", "through", "past", "down", "up", "off", "out",
        "is", "are", "was", "were", "be", "been", "being",
        "have", "has", "had", "do", "does", "did",
        "will", "would", "can", "could", "should", "must", "can't", "won't", "don't",
        "i", "you", "we", "they", "he", "she", "it", "me", "us", "them",
        "my", "your", "our", "their", "this", "that", "these", "those",
        "as", "when", "while", "till", "until", "though", "if", "what", "only", "just", "all", "no", "every", "than"
    ]);

    // Safe prepositions before a replaced noun so we don't produce "in the light" / "on the night" clashes
    const SAFE_PRE_END_WORDS = new Set([
        "the", "a", "an", "my", "your", "our", "their", "this", "that",
        "of", "through", "into", "past", "beyond", "without", "to", "for", "with"
    ]);

    const RECENT_ANCHOR_HISTORY = [];
    const MAX_RECENT_ANCHORS = 24;

    function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function rememberAnchor(rawLine) {
        if (!rawLine) return;
        const idx = RECENT_ANCHOR_HISTORY.indexOf(rawLine);
        if (idx !== -1) RECENT_ANCHOR_HISTORY.splice(idx, 1);
        RECENT_ANCHOR_HISTORY.push(rawLine);
        if (RECENT_ANCHOR_HISTORY.length > MAX_RECENT_ANCHORS) {
            RECENT_ANCHOR_HISTORY.shift();
        }
    }

    /* =================================================================
       3. SMART RHYTHM & RHYME MUTATOR ENGINE
       ================================================================= */
    const Mutator = {
        cleanWord: function(str) {
            return String(str || '').toLowerCase().replace(/[^a-z0-9'\-]/g, '');
        },

        primaryRhythm: function(rhythmStr) {
            if (!rhythmStr || rhythmStr === '–') return '♩';
            return String(rhythmStr).split('/')[0].trim();
        },

        syllableCountFromRhythm: function(rhythmStr) {
            const notes = this.primaryRhythm(rhythmStr).match(/[♩♪♬]/g);
            return notes ? notes.length : 1;
        },

        getWordEntry: function(rawWord) {
            if (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.findWord === 'function') {
                return global.SynthCadenceEngine.findWord(rawWord);
            }
            return null;
        },

        getWordRhythm: function(rawWord) {
            if (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.getWordRhythm === 'function') {
                return this.primaryRhythm(global.SynthCadenceEngine.getWordRhythm(rawWord));
            }
            return '♩';
        },

        getWordRime: function(rawWord) {
            if (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.getWordRime === 'function') {
                return global.SynthCadenceEngine.getWordRime(rawWord);
            }
            return '–';
        },

        countLineSyllables: function(lineStr) {
            const words = String(lineStr || '').trim().split(/\s+/).filter(Boolean);
            let total = 0;
            const self = this;
            words.forEach(function(w) {
                total += self.syllableCountFromRhythm(self.getWordRhythm(w));
            });
            return total;
        },

        getEndRimeCandidates: function(targetRime, excludeWords) {
            if (!global.SynthCadenceEngine || typeof global.SynthCadenceEngine.getAllWords !== 'function') {
                return [];
            }
            const vocab = global.SynthCadenceEngine.getAllWords();
            return vocab.filter(function(w) {
                const lw = w.word.toLowerCase();
                return w.rime === targetRime && (!excludeWords || !excludeWords.has(lw));
            });
        },

        findSubstitute: function(rawWord, isEndWord, excludeSet) {
            const clean = this.cleanWord(rawWord);
            if (!clean || clean.length < 2) return null;

            const excluded = new Set(excludeSet ? Array.from(excludeSet).map(function(x) { return String(x).toLowerCase(); }) : []);
            excluded.add(clean);

            if (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.findWord === 'function') {
                const entry = global.SynthCadenceEngine.findWord(clean);
                if (entry) {
                    const vocab = global.SynthCadenceEngine.getAllWords();

                    if (isEndWord && entry.rime && entry.rime !== '–') {
                        const self = this;
                        const exactRhymeAndRhythm = vocab.filter(function(w) {
                            return w.rime === entry.rime &&
                                !excluded.has(w.word.toLowerCase()) &&
                                self.primaryRhythm(w.rhythm) === self.primaryRhythm(entry.rhythm);
                        });
                        if (exactRhymeAndRhythm.length > 0) {
                            return exactRhymeAndRhythm[Math.floor(Math.random() * exactRhymeAndRhythm.length)].word;
                        }

                        const rhymeMatches = vocab.filter(function(w) {
                            return w.rime === entry.rime && !excluded.has(w.word.toLowerCase());
                        });
                        if (rhymeMatches.length > 0) {
                            return rhymeMatches[Math.floor(Math.random() * rhymeMatches.length)].word;
                        }
                        return null;
                    } else if (!isEndWord && entry.pos) {
                        const self = this;
                        const targetRhythm = self.primaryRhythm(entry.rhythm);
                        const isIng = clean.endsWith('ing');
                        const isPluralOr3sg = (entry.type && (entry.type.indexOf('plural') !== -1 || entry.type.indexOf('3sg') !== -1)) || (clean.endsWith('s') && !clean.endsWith('ss') && !clean.endsWith('us') && entry.pos === 'noun');
                        const isPast = (entry.type && (entry.type.indexOf('past') !== -1 || entry.type.indexOf('participial') !== -1));

                        const strictMatches = vocab.filter(function(w) {
                            const lw = w.word.toLowerCase();
                            if (excluded.has(lw)) return false;
                            if (w.pos !== entry.pos) return false;
                            if (self.primaryRhythm(w.rhythm) !== targetRhythm) return false;

                            if (isIng && !lw.endsWith('ing')) return false;
                            if (!isIng && lw.endsWith('ing')) return false;
                            if (isPluralOr3sg && !lw.endsWith('s')) return false;
                            if (isPast && !(w.type && (w.type.indexOf('past') !== -1 || w.type.indexOf('participial') !== -1))) return false;
                            return true;
                        });
                        if (strictMatches.length > 0) {
                            return strictMatches[Math.floor(Math.random() * strictMatches.length)].word;
                        }

                        const rhythmPosMatches = vocab.filter(function(w) {
                            const lw = w.word.toLowerCase();
                            return !excluded.has(lw) &&
                                w.pos === entry.pos &&
                                self.primaryRhythm(w.rhythm) === targetRhythm &&
                                !lw.endsWith('ing') && !isIng;
                        });
                        if (rhythmPosMatches.length > 0) {
                            return rhythmPosMatches[Math.floor(Math.random() * rhythmPosMatches.length)].word;
                        }
                    }
                }
            }

            if (THEMATIC_REPLACEMENTS[clean]) {
                const choices = THEMATIC_REPLACEMENTS[clean].filter(function(c) {
                    return !excluded.has(c.toLowerCase());
                });
                if (choices.length > 0) {
                    return choices[Math.floor(Math.random() * choices.length)];
                }
            }

            return null;
        },

        fixArticles: function(words) {
            for (let i = 0; i < words.length - 1; i++) {
                const cleanCur = this.cleanWord(words[i]);
                const cleanNext = this.cleanWord(words[i + 1]);
                if (!cleanNext) continue;

                if (cleanCur === 'a' || cleanCur === 'an') {
                    const vowelStart = /^[aeiou]/i.test(cleanNext);
                    const consonantExceptions = /^(one|once|use|used|user|usual|unit|united|unique|universal|universe|euro)/i.test(cleanNext);
                    const silentH = /^(hour|hours|honest|honor|heir)/i.test(cleanNext);
                    const needAn = (vowelStart && !consonantExceptions) || silentH;
                    const isCap = /^[A-Z]/.test(words[i]);
                    words[i] = needAn ? (isCap ? 'An' : 'an') : (isCap ? 'A' : 'a');
                }
            }
            return words;
        },

        formatWithOriginalPunctuation: function(originalToken, newWord) {
            let formatted = newWord;
            if (/^[A-Z]/.test(originalToken)) {
                formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
            }
            const leadingPunct = originalToken.match(/^[^a-zA-Z0-9]+/);
            const trailingPunct = originalToken.match(/[^a-zA-Z0-9]+$/);
            return (leadingPunct ? leadingPunct[0] : '') + formatted + (trailingPunct ? trailingPunct[0] : '');
        },

        /**
         * Finds or adapts a DIFFERENT line from the pool (so it never clones Line 1's
         * sentence structure) while matching anchorLine's syllable/rhythm cadence and
         * targetRime, and NEVER reusing any word in usedEndWords.
         */
        findOrAdaptDiverseLine: function(anchorLine, targetRime, pool, usedEndWords, usedLineStrings, usedPoolTemplates) {
            const self = this;
            const anchorSylls = self.countLineSyllables(anchorLine);
            const anchorWords = anchorLine.trim().split(/\s+/);
            const anchorEndClean = self.cleanWord(anchorWords[anchorWords.length - 1]);
            const anchorEndRhythm = self.getWordRhythm(anchorEndClean);
            const anchorEndSylls = self.syllableCountFromRhythm(anchorEndRhythm);
            const vocab = (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.getAllWords === 'function')
                ? global.SynthCadenceEngine.getAllWords()
                : [];

            const shuffledPool = shuffleArray(pool);

            // Tier A: Natural pool line already ending in targetRime with similar rhythm and unused end word
            for (let i = 0; i < shuffledPool.length; i++) {
                const cand = shuffledPool[i];
                if (usedPoolTemplates && usedPoolTemplates.has(cand)) continue;
                const words = cand.trim().split(/\s+/);
                const lastClean = self.cleanWord(words[words.length - 1]);
                const rime = self.getWordRime(lastClean);
                const sylls = self.countLineSyllables(cand);

                if (rime === targetRime && !usedEndWords.has(lastClean) && Math.abs(sylls - anchorSylls) <= 2) {
                    if (usedPoolTemplates) usedPoolTemplates.add(cand);
                    usedEndWords.add(lastClean);
                    const mutated = self.mutateLine(cand, { chance: 0.7, preserveEndWord: true });
                    if (usedLineStrings) usedLineStrings.add(mutated);
                    return mutated;
                }
            }

            // Tier B: Distinct pool line with matching syllable rhythm whose end word is cleanly adapted to targetRime
            const endRimeOptions = vocab.filter(function(w) {
                return w.rime === targetRime && !usedEndWords.has(w.word.toLowerCase());
            });

            if (endRimeOptions.length > 0) {
                for (let tolerance = 1; tolerance <= 2; tolerance++) {
                    for (let i = 0; i < shuffledPool.length; i++) {
                        const cand = shuffledPool[i];
                        if (usedPoolTemplates && usedPoolTemplates.has(cand)) continue;

                        const words = cand.trim().split(/\s+/);
                        if (words.length < 4) continue;
                        const sylls = self.countLineSyllables(cand);
                        if (Math.abs(sylls - anchorSylls) > tolerance) continue;

                        const lastRaw = words[words.length - 1];
                        const lastClean = self.cleanWord(lastRaw);
                        const lastEntry = self.getWordEntry(lastClean);
                        if (!lastEntry) continue;

                        const prevClean = self.cleanWord(words[words.length - 2]);
                        const prevEntry = self.getWordEntry(prevClean);
                        // Avoid swapping a noun immediately after in/on/at to prevent preposition clashes
                        if ((prevClean === 'in' || prevClean === 'on' || prevClean === 'at') && lastEntry.pos === 'noun') {
                            continue;
                        }
                        if (prevEntry && !SAFE_PRE_END_WORDS.has(prevClean) && prevEntry.pos !== 'adj' && prevEntry.pos !== 'verb') {
                            continue;
                        }

                        const matchingEndCandidates = endRimeOptions.filter(function(w) {
                            if (w.pos !== lastEntry.pos) return false;
                            // Keep plural/singular agreement
                            const origPlural = lastEntry.type && lastEntry.type.indexOf('plural') !== -1;
                            const candPlural = w.type && w.type.indexOf('plural') !== -1;
                            if (origPlural !== candPlural) return false;
                            return self.syllableCountFromRhythm(w.rhythm) === anchorEndSylls ||
                                self.syllableCountFromRhythm(w.rhythm) === self.syllableCountFromRhythm(lastEntry.rhythm);
                        });

                        const fallbackPosCandidates = matchingEndCandidates.length > 0
                            ? matchingEndCandidates
                            : endRimeOptions.filter(function(w) { return w.pos === lastEntry.pos; });

                        if (fallbackPosCandidates.length > 0) {
                            const chosenEnd = fallbackPosCandidates[Math.floor(Math.random() * fallbackPosCandidates.length)].word;
                            if (usedPoolTemplates) usedPoolTemplates.add(cand);
                            usedEndWords.add(chosenEnd.toLowerCase());
                            words[words.length - 1] = self.formatWithOriginalPunctuation(lastRaw, chosenEnd);
                            self.fixArticles(words);
                            const adapted = self.mutateLine(words.join(' '), { chance: 0.65, preserveEndWord: true });
                            if (!usedLineStrings || !usedLineStrings.has(adapted)) {
                                if (usedLineStrings) usedLineStrings.add(adapted);
                                return adapted;
                            }
                        }
                    }
                }
            }

            // Tier C: Fallback structural builder (heavily mutated so it's distinct)
            return self.buildMatchingLine(anchorLine, targetRime, usedEndWords, usedLineStrings);
        },

        buildMatchingLine: function(anchorLine, targetRime, usedEndWords, usedLineStrings) {
            const rawWords = anchorLine.trim().split(/\s+/);
            if (rawWords.length === 0) return anchorLine;

            const self = this;
            const vocab = (global.SynthCadenceEngine && typeof global.SynthCadenceEngine.getAllWords === 'function')
                ? global.SynthCadenceEngine.getAllWords()
                : [];

            const lineUsedInternal = new Set();
            const outWords = rawWords.slice();
            const lastIdx = outWords.length - 1;

            for (let i = 0; i < lastIdx; i++) {
                const rawTok = outWords[i];
                const clean = self.cleanWord(rawTok);
                if (!clean || KEEP_FUNCTION_WORDS.has(clean)) {
                    lineUsedInternal.add(clean);
                    continue;
                }

                const sub = self.findSubstitute(rawTok, false, lineUsedInternal);
                if (sub) {
                    outWords[i] = self.formatWithOriginalPunctuation(rawTok, sub);
                    lineUsedInternal.add(sub.toLowerCase());
                } else {
                    lineUsedInternal.add(clean);
                }
            }

            const lastRaw = outWords[lastIdx];
            const lastClean = self.cleanWord(lastRaw);
            const lastEntry = self.getWordEntry(lastClean);
            const lastRhythm = self.getWordRhythm(lastClean);
            const lastSylls = self.syllableCountFromRhythm(lastRhythm);
            const lastPos = lastEntry ? lastEntry.pos : null;

            const poolCandidates = vocab.filter(function(w) {
                const lw = w.word.toLowerCase();
                return w.rime === targetRime && !usedEndWords.has(lw) && lw !== lastClean;
            });

            let chosenEndWord = null;
            if (poolCandidates.length > 0) {
                const tier1 = poolCandidates.filter(function(w) {
                    return w.pos === lastPos && self.primaryRhythm(w.rhythm) === lastRhythm;
                });
                const tier2 = poolCandidates.filter(function(w) {
                    return w.pos === lastPos && self.syllableCountFromRhythm(w.rhythm) === lastSylls;
                });
                const tier3 = poolCandidates.filter(function(w) {
                    return self.primaryRhythm(w.rhythm) === lastRhythm;
                });
                const tier4 = poolCandidates.filter(function(w) {
                    return w.pos === lastPos;
                });

                const bestTier = tier1.length ? tier1 : (tier2.length ? tier2 : (tier3.length ? tier3 : (tier4.length ? tier4 : poolCandidates)));
                chosenEndWord = bestTier[Math.floor(Math.random() * bestTier.length)].word;
            } else {
                const subEnd = self.findSubstitute(lastRaw, true, usedEndWords);
                if (subEnd) chosenEndWord = subEnd;
            }

            if (chosenEndWord) {
                usedEndWords.add(chosenEndWord.toLowerCase());
                outWords[lastIdx] = self.formatWithOriginalPunctuation(lastRaw, chosenEndWord);
            }

            self.fixArticles(outWords);
            if (outWords.length > 0) {
                outWords[0] = outWords[0].charAt(0).toUpperCase() + outWords[0].slice(1);
            }

            const finalStr = outWords.join(' ');
            if (usedLineStrings) usedLineStrings.add(finalStr);
            return finalStr;
        },

        mutateLine: function(lineText, options) {
            if (!lineText || typeof lineText !== 'string') return lineText;
            options = options || {};

            const chance = (typeof options.chance === 'number') ? options.chance : 0.8;
            if (Math.random() > chance) {
                return lineText;
            }

            const words = lineText.trim().split(/\s+/);
            if (words.length <= 2) return lineText;

            const excludeSet = new Set(options.excludeEndWords ? Array.from(options.excludeEndWords) : []);
            const candidates = [];
            for (let i = 0; i < words.length; i++) {
                const clean = this.cleanWord(words[i]);
                if (clean.length >= 3 && !KEEP_FUNCTION_WORDS.has(clean)) {
                    candidates.push({
                        index: i,
                        raw: words[i],
                        clean: clean,
                        isEndWord: (i === words.length - 1)
                    });
                }
            }

            if (candidates.length === 0) return lineText;

            const numMutations = Math.min(candidates.length, Math.random() < 0.55 ? 1 : 2);
            const shuffled = shuffleArray(candidates);
            const selected = shuffled.slice(0, numMutations);

            const self = this;
            selected.forEach(function(item) {
                if (item.isEndWord && options.preserveEndWord) return;
                const sub = self.findSubstitute(item.raw, item.isEndWord, excludeSet);
                if (sub && sub.toLowerCase() !== item.clean.toLowerCase()) {
                    words[item.index] = self.formatWithOriginalPunctuation(item.raw, sub);
                    if (item.isEndWord) excludeSet.add(sub.toLowerCase());
                }
            });

            this.fixArticles(words);
            return words.join(' ');
        }
    };

    /* =================================================================
       4. PUBLIC LINE ENGINE API
       ================================================================= */
    const SynthLineEngine = {
        getLine: function(sectionType, options) {
            options = options || {};
            const pool = LINE_POOL[sectionType] || LINE_POOL.verse;
            const shuffled = shuffleArray(pool);
            const rawLine = shuffled.find(function(l) {
                return RECENT_ANCHOR_HISTORY.indexOf(l) === -1;
            }) || shuffled[0];
            rememberAnchor(rawLine);

            if (options.mutate === false) {
                return rawLine;
            }
            return Mutator.mutateLine(rawLine, options);
        },

        /**
         * Generates a 4-line (or custom count) section where Line 1 is freshly chosen
         * & varied, and subsequent lines follow AAAA or ABAB rhyme & rhythm with
         * diverse sentence structures and zero repeated end-rhyme words.
         */
        getSectionLines: function(sectionType, count, options) {
            count = count || 4;
            options = options || {};
            const pool = LINE_POOL[sectionType] || LINE_POOL.verse;
            const shuffled = shuffleArray(pool);

            let scheme = options.scheme || 'auto';
            if (scheme === 'auto') {
                scheme = Math.random() < 0.5 ? 'AAAA' : 'ABAB';
            }

            const usedEndWords = new Set();
            const usedLineStrings = new Set();
            const usedPoolTemplates = new Set();

            function countDistinctRimes(lineStr) {
                const toks = lineStr.trim().split(/\s+/);
                const lastClean = Mutator.cleanWord(toks[toks.length - 1]);
                const rime = Mutator.getWordRime(lastClean);
                if (!rime || rime === '–') return { rime: '–', lastClean: lastClean, count: 0 };
                const cands = Mutator.getEndRimeCandidates(rime, null);
                return { rime: rime, lastClean: lastClean, count: cands.length };
            }

            const minNeededA = (scheme === 'AAAA') ? Math.max(4, count) : 2;

            // Pick a fresh Line 1 not in RECENT_ANCHOR_HISTORY whenever possible
            let line1Raw = shuffled.find(function(l) {
                return RECENT_ANCHOR_HISTORY.indexOf(l) === -1 && countDistinctRimes(l).count >= minNeededA;
            }) || shuffled.find(function(l) {
                return countDistinctRimes(l).count >= minNeededA;
            }) || shuffled[0];

            rememberAnchor(line1Raw);
            usedPoolTemplates.add(line1Raw);

            let line1 = (options.mutate === false)
                ? line1Raw
                : Mutator.mutateLine(line1Raw, { chance: 0.8, preserveEndWord: false, excludeEndWords: usedEndWords });

            const info1 = countDistinctRimes(line1);
            const rimeA = info1.rime;
            usedEndWords.add(info1.lastClean);
            usedLineStrings.add(line1);

            if (count === 1) {
                return [line1];
            }

            if (scheme === 'AAAA') {
                const lines = [line1];
                for (let i = 1; i < count; i++) {
                    const nextLine = Mutator.findOrAdaptDiverseLine(line1, rimeA, pool, usedEndWords, usedLineStrings, usedPoolTemplates);
                    lines.push(nextLine);
                }
                return lines;
            }

            // ABAB: pick fresh Line 2 with a different rime family
            let line2Raw = shuffled.find(function(l) {
                if (usedPoolTemplates.has(l)) return false;
                if (RECENT_ANCHOR_HISTORY.indexOf(l) !== -1) return false;
                const info = countDistinctRimes(l);
                return info.rime !== rimeA && info.count >= 2 && !usedEndWords.has(info.lastClean);
            }) || shuffled.find(function(l) {
                if (usedPoolTemplates.has(l)) return false;
                const info = countDistinctRimes(l);
                return info.rime !== rimeA && info.count >= 2 && !usedEndWords.has(info.lastClean);
            }) || shuffled.find(function(l) {
                return !usedPoolTemplates.has(l) && !usedEndWords.has(countDistinctRimes(l).lastClean);
            }) || shuffled[1] || shuffled[0];

            rememberAnchor(line2Raw);
            usedPoolTemplates.add(line2Raw);

            let line2 = (options.mutate === false)
                ? line2Raw
                : Mutator.mutateLine(line2Raw, { chance: 0.8, preserveEndWord: false, excludeEndWords: usedEndWords });

            const info2 = countDistinctRimes(line2);
            const rimeB = info2.rime;
            usedEndWords.add(info2.lastClean);
            usedLineStrings.add(line2);

            const result = [line1, line2];
            for (let i = 2; i < count; i++) {
                if (i % 2 === 0) {
                    result.push(Mutator.findOrAdaptDiverseLine(line1, rimeA, pool, usedEndWords, usedLineStrings, usedPoolTemplates));
                } else {
                    result.push(Mutator.findOrAdaptDiverseLine(line2, rimeB, pool, usedEndWords, usedLineStrings, usedPoolTemplates));
                }
            }
            return result;
        },

        rerollMatchingLine: function(anchorLine, excludeEndWords, sectionType) {
            const toks = anchorLine.trim().split(/\s+/);
            const lastClean = Mutator.cleanWord(toks[toks.length - 1]);
            const rime = Mutator.getWordRime(lastClean);
            const used = new Set(excludeEndWords || []);
            used.add(lastClean);
            const pool = LINE_POOL[sectionType] || LINE_POOL.verse;
            const usedTemplates = new Set([anchorLine]);
            return Mutator.findOrAdaptDiverseLine(anchorLine, rime, pool, used, null, usedTemplates);
        },

        mutateLine: function(text, options) {
            return Mutator.mutateLine(text, options);
        },

        getRawPool: function() {
            return LINE_POOL;
        }
    };

    /* =================================================================
       5. GLOBAL EXPOSURE
       ================================================================= */
    global.SYNTH_LINE_POOL = LINE_POOL;
    global.SynthLineEngine = SynthLineEngine;

})(typeof window !== 'undefined' ? window : this);