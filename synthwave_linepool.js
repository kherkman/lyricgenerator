/**
 * =====================================================================
 * SYNTHWAVE MASTER LINE POOL & SMART CADENCE MUTATOR (AAAA / ABAB)
 * =====================================================================
 * Standalone IIFE module — works offline with file:// URLs (no server needed).
 * Exposes window.SYNTH_LINE_POOL and window.SynthLineEngine.
 *
 * Features:
 *  - Massive section line pools (Verse, Chorus, Bridge, Outro).
 *  - Strict non-repeating end-rhyme word tracking.
 *  - AAAA and ABAB section generation anchored to Line 1 (and Line 2 for ABAB)
 *    matching both IPA rhyme family and exact per-word rhythmic cadence.
 */
(function(global) {
    'use strict';

    /* =================================================================
       1. EXPANDED MASTER LINE POOL BY SECTION
       ================================================================= */
    const LINE_POOL = {
        verse: [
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
        "night": ["light", "sight", "flight", "height"],
        "light": ["night", "sight", "flight", "height"],
        "chrome": ["glass", "rain", "steel", "grid", "mesh", "frame"],
        "glass": ["chrome", "rain", "asphalt", "steel", "ice"],
        "haze": ["mist", "days", "rays", "phase", "maze"],
        "arcade": ["cascade", "parade", "shade", "blade", "fade"],
        "shadows": ["echoes", "drivers", "lasers", "phantoms", "mirrors"],
        "rain": ["lane", "drain", "vein", "pain", "plane", "chain"],
        "asphalt": ["concrete", "highway", "freeway", "roadway"],
        "driver": ["rider", "cruiser", "racer", "drifter", "stranger"],
        "drivers": ["riders", "cruisers", "racers", "drifters", "strangers"],
        "engine": ["motor", "turbo", "pulse", "chassis"],
        "engines": ["motors", "turbos", "signals", "circuits"],
        "heartbeat": ["bassline", "frequency", "pulse", "rhythm"],
        "streetlights": ["headlights", "taillights", "skylights", "lasers"],
        "coastline": ["skyline", "borderline", "bassline"],
        "tape": ["wire", "film", "code", "reel"],
        "memory": ["frequency", "telemetry", "illusion", "obsession"],
        "frequencies": ["velocities", "trajectories", "harmonics"],
        "drive": ["ride", "race", "drift", "cruise", "glide", "speed"],
        "burn": ["turn", "glow", "bleed", "fade", "ignite", "flare"],
        "burning": ["turning", "bleeding", "glowing", "fading", "racing"],
        "fade": ["arcade", "parade", "shade", "blade", "cascade"],
        "chasing": ["tracking", "hunting", "following", "seeking"],
        "ignite": ["unwind", "rewind", "survive", "revive", "collide"],
        "surrender": ["abandon", "remember", "discover", "extinguish"],
        "screaming": ["roaring", "howling", "crying", "surging"],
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

    const KEEP_FUNCTION_WORDS = new Set([
        "the", "a", "an", "and", "but", "or", "nor", "so", "yet",
        "in", "on", "at", "to", "for", "of", "with", "from", "by", "into", "onto",
        "is", "are", "was", "were", "be", "been", "being",
        "have", "has", "had", "do", "does", "did",
        "will", "would", "can", "could", "should", "must", "can't", "won't", "don't",
        "i", "you", "we", "they", "he", "she", "it", "me", "us", "them",
        "my", "your", "our", "their", "this", "that", "these", "those",
        "as", "when", "while", "till", "though", "if", "what", "only", "just", "all", "no"
    ]);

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

        /**
         * Find a smart substitute word, strictly excluding any words in excludeSet
         * so rhyming NEVER reuses the same word.
         */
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
         * Builds a new line that strictly matches `anchorLine`'s per-word rhythm
         * and ends on an UNUSED word from `targetRime`.
         */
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

            // 1. Replace internal content words while preserving exact rhythm & grammar
            for (let i = 0; i < lastIdx; i++) {
                const rawTok = outWords[i];
                const clean = self.cleanWord(rawTok);
                if (!clean || KEEP_FUNCTION_WORDS.has(clean)) {
                    lineUsedInternal.add(clean);
                    continue;
                }

                // Mutate most content words (~80%) so each generated line feels fresh while keeping exact rhythm
                if (Math.random() < 0.85) {
                    const sub = self.findSubstitute(rawTok, false, lineUsedInternal);
                    if (sub) {
                        outWords[i] = self.formatWithOriginalPunctuation(rawTok, sub);
                        lineUsedInternal.add(sub.toLowerCase());
                        continue;
                    }
                }
                lineUsedInternal.add(clean);
            }

            // 2. Choose final rhyming word with targetRime, NEVER in usedEndWords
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

            const result = outWords.join(' ');
            if (usedLineStrings && usedLineStrings.has(result)) {
                // Force extra internal variation if exact duplicate line happened
                for (let i = 0; i < lastIdx; i++) {
                    const clean = self.cleanWord(outWords[i]);
                    if (clean && !KEEP_FUNCTION_WORDS.has(clean)) {
                        const sub2 = self.findSubstitute(outWords[i], false, lineUsedInternal);
                        if (sub2) {
                            outWords[i] = self.formatWithOriginalPunctuation(outWords[i], sub2);
                            break;
                        }
                    }
                }
            }

            const finalStr = outWords.join(' ');
            if (usedLineStrings) usedLineStrings.add(finalStr);
            return finalStr;
        },

        mutateLine: function(lineText, options) {
            if (!lineText || typeof lineText !== 'string') return lineText;
            options = options || {};

            const chance = (typeof options.chance === 'number') ? options.chance : 0.75;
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

            const numMutations = Math.min(candidates.length, Math.random() < 0.65 ? 1 : 2);
            const shuffled = candidates.slice().sort(function() { return 0.5 - Math.random(); });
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
            const rawLine = pool[Math.floor(Math.random() * pool.length)];

            if (options.mutate === false) {
                return rawLine;
            }
            return Mutator.mutateLine(rawLine, options);
        },

        /**
         * Generates a 4-line (or custom count) section strictly following
         * AAAA or ABAB rhyme and rhythm anchored to Line 1 (and Line 2 for ABAB),
         * never repeating the same rhyming end word.
         */
        getSectionLines: function(sectionType, count, options) {
            count = count || 4;
            options = options || {};
            const pool = (LINE_POOL[sectionType] || LINE_POOL.verse).slice();
            const shuffled = pool.sort(function() { return 0.5 - Math.random(); });

            let scheme = options.scheme || 'auto';
            if (scheme === 'auto') {
                scheme = Math.random() < 0.5 ? 'AAAA' : 'ABAB';
            }

            const usedEndWords = new Set();
            const usedLineStrings = new Set();

            // Helper to check how many distinct rhyming words exist in vocabulary for a line's rime
            function countDistinctRimes(lineStr) {
                const toks = lineStr.trim().split(/\s+/);
                const lastClean = Mutator.cleanWord(toks[toks.length - 1]);
                const rime = Mutator.getWordRime(lastClean);
                if (!rime || rime === '–') return { rime: '–', lastClean: lastClean, count: 0 };
                const cands = Mutator.getEndRimeCandidates(rime, null);
                return { rime: rime, lastClean: lastClean, count: cands.length };
            }

            // Pick Line 1 with enough distinct rhyming words (4+ for AAAA, 2+ for ABAB)
            const minNeededA = (scheme === 'AAAA') ? Math.max(4, count) : 2;
            let line1Raw = shuffled.find(function(l) {
                return countDistinctRimes(l).count >= minNeededA;
            }) || shuffled[0];

            let line1 = (options.mutate === false)
                ? line1Raw
                : Mutator.mutateLine(line1Raw, { chance: 0.7, preserveEndWord: false, excludeEndWords: usedEndWords });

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
                    const nextLine = Mutator.buildMatchingLine(line1, rimeA, usedEndWords, usedLineStrings);
                    lines.push(nextLine);
                }
                return lines;
            }

            // ABAB scheme: pick Line 2 with a DIFFERENT rime family (2+ distinct words)
            let line2Raw = shuffled.find(function(l) {
                const info = countDistinctRimes(l);
                return info.rime !== rimeA && info.count >= 2 && !usedEndWords.has(info.lastClean);
            }) || shuffled.find(function(l) {
                return !usedEndWords.has(countDistinctRimes(l).lastClean);
            }) || shuffled[1] || shuffled[0];

            let line2 = (options.mutate === false)
                ? line2Raw
                : Mutator.mutateLine(line2Raw, { chance: 0.7, preserveEndWord: false, excludeEndWords: usedEndWords });

            const info2 = countDistinctRimes(line2);
            const rimeB = info2.rime;
            usedEndWords.add(info2.lastClean);
            usedLineStrings.add(line2);

            const result = [line1, line2];
            for (let i = 2; i < count; i++) {
                if (i % 2 === 0) {
                    // Matches Line 1's rhythm & Rime A (without repeating end word)
                    result.push(Mutator.buildMatchingLine(line1, rimeA, usedEndWords, usedLineStrings));
                } else {
                    // Matches Line 2's rhythm & Rime B (without repeating end word)
                    result.push(Mutator.buildMatchingLine(line2, rimeB, usedEndWords, usedLineStrings));
                }
            }
            return result;
        },

        /**
         * Rerolls a single line matching an anchor line's rhythm and rime,
         * excluding all already-used end words in the section.
         */
        rerollMatchingLine: function(anchorLine, excludeEndWords) {
            const toks = anchorLine.trim().split(/\s+/);
            const lastClean = Mutator.cleanWord(toks[toks.length - 1]);
            const rime = Mutator.getWordRime(lastClean);
            const used = new Set(excludeEndWords || []);
            used.add(lastClean);
            return Mutator.buildMatchingLine(anchorLine, rime, used, null);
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