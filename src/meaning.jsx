const tarotMeanings = [
  {
    "tarotCards": [
      {
        "name": "The Fool",
        "number": 0,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "New beginnings, innocence, spontaneity, free spirit, adventure, potential, leap of faith",
          "reversed": "Recklessness, risk-taking, foolishness, lack of direction, poor judgment, chaos",
          "past": {
            "upright": "The Fool in the past indicates a time when you took a leap of faith or started something new with innocent optimism and unlimited potential.",
            "reversed": "The Fool reversed in the past suggests a period of reckless decisions or missed opportunities due to poor judgment or fear of taking necessary risks."
          },
          "present": {
            "upright": "The Fool in the present encourages you to embrace new beginnings with an open heart and trust in the journey ahead, even if the path is unclear.",
            "reversed": "The Fool reversed in the present warns against impulsive actions and suggests you need more planning and direction before moving forward."
          },
          "future": {
            "upright": "The Fool in the future promises exciting new adventures and opportunities that will require courage and faith to pursue.",
            "reversed": "The Fool reversed in the future indicates potential setbacks due to poor planning or warns against taking unnecessary risks without proper preparation."
          },
          "yesNo": {
            "upright": "Yes - embrace the new opportunity with optimism and trust.",
            "reversed": "No - more preparation and planning are needed before proceeding."
          }
        },
        "keywords": ["beginnings", "adventure", "potential", "innocence"],
        "element": "Air",
        "astrological": "Uranus"
      },
      {
        "name": "The Magician",
        "number": 1,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Manifestation, resourcefulness, power, inspired action, determination, willpower",
          "reversed": "Manipulation, poor planning, untapped talents, lack of focus, illusion",
          "past": {
            "upright": "The Magician in the past represents a time when you successfully manifested your desires through focused will and skillful use of your resources.",
            "reversed": "The Magician reversed in the past indicates a period of wasted potential or manipulation that led to unfulfilled goals and scattered energy."
          },
          "present": {
            "upright": "The Magician in the present signals that you have all the tools and power needed to manifest your goals through focused determination and skillful action.",
            "reversed": "The Magician reversed in the present suggests you're either manipulating others or being manipulated, or failing to use your talents effectively."
          },
          "future": {
            "upright": "The Magician in the future promises successful manifestation of your desires through proper application of your skills and unwavering focus.",
            "reversed": "The Magician reversed in the future warns of potential deception or self-sabotage that could prevent you from achieving your goals."
          },
          "yesNo": {
            "upright": "Yes - you have the power and resources to make it happen.",
            "reversed": "No - there are hidden obstacles or deception blocking your path."
          }
        },
        "keywords": ["manifestation", "power", "skill", "concentration"],
        "element": "Air",
        "astrological": "Mercury"
      },
      {
        "name": "The High Priestess",
        "number": 2,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Intuition, sacred knowledge, divine feminine, the subconscious mind, inner wisdom",
          "reversed": "Secrets, disconnected from intuition, withdrawal, silence, repressed feelings",
          "past": {
            "upright": "The High Priestess in the past represents a time when you trusted your intuition and inner wisdom to guide important decisions.",
            "reversed": "The High Priestess reversed in the past suggests you ignored your intuition or were disconnected from your inner voice when guidance was needed."
          },
          "present": {
            "upright": "The High Priestess in the present encourages you to trust your intuition and look within for answers rather than seeking external validation.",
            "reversed": "The High Priestess reversed in the present indicates you're blocking your intuitive abilities or keeping important secrets that need to be addressed."
          },
          "future": {
            "upright": "The High Priestess in the future promises that trusting your intuition will lead to profound insights and spiritual growth.",
            "reversed": "The High Priestess reversed in the future warns of hidden information or suggests you'll need to reconnect with your inner wisdom."
          },
          "yesNo": {
            "upright": "Maybe - trust your intuition to guide you to the right answer.",
            "reversed": "Unclear - hidden factors or blocked intuition prevent a clear answer."
          }
        },
        "keywords": ["intuition", "mystery", "subconscious", "inner-knowing"],
        "element": "Water",
        "astrological": "Moon"
      },
      {
        "name": "The Empress",
        "number": 3,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Femininity, beauty, nature, nurturing, abundance, fertility, creativity",
          "reversed": "Creative block, dependence on others, smothering, lack of growth, barrenness",
          "past": {
            "upright": "The Empress in the past represents a time of abundance, creativity, and nurturing that brought growth and prosperity to your life.",
            "reversed": "The Empress reversed in the past indicates a period of creative blocks, dependency, or neglecting self-care and natural growth."
          },
          "present": {
            "upright": "The Empress in the present encourages you to embrace your creative and nurturing side while connecting with the natural abundance around you.",
            "reversed": "The Empress reversed in the present suggests you're experiencing creative blocks or being overly dependent on others instead of nurturing yourself."
          },
          "future": {
            "upright": "The Empress in the future promises a period of growth, abundance, and creative fulfillment through embracing your nurturing nature.",
            "reversed": "The Empress reversed in the future warns of potential creative stagnation or the need to break free from dependency on others."
          },
          "yesNo": {
            "upright": "Yes - abundance and growth support your endeavor.",
            "reversed": "No - creative blocks or dependency issues need to be resolved first."
          }
        },
        "keywords": ["abundance", "nature", "femininity", "creativity"],
        "element": "Earth",
        "astrological": "Venus"
      },
      {
        "name": "The Emperor",
        "number": 4,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Authority, establishment, structure, father figure, leadership, stability",
          "reversed": "Tyranny, rigidity, coldness, control issues, lack of discipline, chaos",
          "past": {
            "upright": "The Emperor in the past represents a time when strong leadership and structure provided the foundation for your current achievements.",
            "reversed": "The Emperor reversed in the past indicates a period of chaos due to lack of discipline or problems with authority figures and rigid control."
          },
          "present": {
            "upright": "The Emperor in the present calls for you to take charge with confidence and establish the structure and discipline needed for success.",
            "reversed": "The Emperor reversed in the present suggests you're either being too controlling or lacking the discipline and structure needed to achieve your goals."
          },
          "future": {
            "upright": "The Emperor in the future promises success through strong leadership, discipline, and the establishment of solid foundations.",
            "reversed": "The Emperor reversed in the future warns of potential conflicts with authority or the negative consequences of being too rigid or controlling."
          },
          "yesNo": {
            "upright": "Yes - take charge and establish the structure needed for success.",
            "reversed": "No - control issues or lack of discipline will hinder progress."
          }
        },
        "keywords": ["authority", "structure", "control", "leadership"],
        "element": "Fire",
        "astrological": "Aries"
      },
      {
        "name": "The Hierophant",
        "number": 5,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Spiritual wisdom, religious beliefs, conformity, tradition, institutions, teaching",
          "reversed": "Personal beliefs, freedom, challenging tradition, unconventional, rebellion",
          "past": {
            "upright": "The Hierophant in the past represents a time when traditional wisdom, education, or spiritual guidance provided important foundation for your growth.",
            "reversed": "The Hierophant reversed in the past indicates a period when you challenged conventional wisdom or broke free from restrictive traditional beliefs."
          },
          "present": {
            "upright": "The Hierophant in the present suggests you may benefit from seeking traditional wisdom, formal education, or guidance from established institutions.",
            "reversed": "The Hierophant reversed in the present encourages you to question tradition and find your own spiritual path rather than conforming to others' expectations."
          },
          "future": {
            "upright": "The Hierophant in the future indicates that traditional approaches or formal learning will play an important role in your development.",
            "reversed": "The Hierophant reversed in the future suggests you'll need to break from convention and forge your own unique path to achieve your goals."
          },
          "yesNo": {
            "upright": "Yes - traditional approaches and established wisdom support your path.",
            "reversed": "No - conventional methods won't work; you need an unconventional approach."
          }
        },
        "keywords": ["tradition", "conformity", "morality", "ethics"],
        "element": "Earth",
        "astrological": "Taurus"
      },
      {
        "name": "The Lovers",
        "number": 6,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Love, harmony, relationships, values alignment, choices, union, partnership",
          "reversed": "Disharmony, imbalance, misalignment of values, bad choices, separation",
          "past": {
            "upright": "The Lovers in the past represents a significant relationship or important choice that was made with love and alignment of values.",
            "reversed": "The Lovers reversed in the past indicates a period of relationship discord or poor choices that led to separation or misalignment."
          },
          "present": {
            "upright": "The Lovers in the present suggests you're facing an important choice about relationships or values that requires careful consideration of what truly matters to you.",
            "reversed": "The Lovers reversed in the present indicates disharmony in relationships or making choices that don't align with your core values."
          },
          "future": {
            "upright": "The Lovers in the future promises harmonious relationships and choices made from a place of love and aligned values.",
            "reversed": "The Lovers reversed in the future warns of potential relationship conflicts or poor choices that could lead to separation or regret."
          },
          "yesNo": {
            "upright": "Yes - if it aligns with your values and brings harmony.",
            "reversed": "No - the choice would create disharmony or conflict with your values."
          }
        },
        "keywords": ["relationships", "love", "harmony", "choices"],
        "element": "Air",
        "astrological": "Gemini"
      },
      {
        "name": "The Chariot",
        "number": 7,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Control, willpower, success, determination, direction, self-discipline",
          "reversed": "Lack of control, lack of direction, aggression, obstacles, scattered energy",
          "past": {
            "upright": "The Chariot in the past represents a time when your determination and self-control led to significant victories and forward movement.",
            "reversed": "The Chariot reversed in the past indicates a period of losing control or lacking direction that prevented you from achieving your goals."
          },
          "present": {
            "upright": "The Chariot in the present encourages you to harness your willpower and determination to overcome obstacles and achieve success.",
            "reversed": "The Chariot reversed in the present suggests you're struggling with self-control or lacking clear direction in pursuing your goals."
          },
          "future": {
            "upright": "The Chariot in the future promises victory and success through focused determination and maintaining control over your circumstances.",
            "reversed": "The Chariot reversed in the future warns of potential loss of control or obstacles that could derail your progress if not addressed."
          },
          "yesNo": {
            "upright": "Yes - your determination and willpower will lead to success.",
            "reversed": "No - lack of control or direction will prevent success."
          }
        },
        "keywords": ["control", "determination", "victory", "willpower"],
        "element": "Water",
        "astrological": "Cancer"
      },
      {
        "name": "Strength",
        "number": 8,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Strength, courage, persuasion, influence, compassion, self-control, inner power",
          "reversed": "Self-doubt, lack of confidence, lack of self-control, weakness, insecurity",
          "past": {
            "upright": "Strength in the past represents a time when you overcame challenges through inner courage, compassion, and gentle but firm resolve.",
            "reversed": "Strength reversed in the past indicates a period of self-doubt or lack of confidence that prevented you from standing up for yourself or others."
          },
          "present": {
            "upright": "Strength in the present encourages you to approach current challenges with compassion, patience, and inner fortitude rather than force.",
            "reversed": "Strength reversed in the present suggests you're struggling with self-doubt or lacking the confidence needed to handle your current situation."
          },
          "future": {
            "upright": "Strength in the future promises that approaching challenges with compassion and inner courage will lead to lasting positive outcomes.",
            "reversed": "Strength reversed in the future warns that self-doubt or lack of confidence could undermine your ability to handle upcoming challenges."
          },
          "yesNo": {
            "upright": "Yes - you have the inner strength and courage to succeed.",
            "reversed": "No - self-doubt and lack of confidence are holding you back."
          }
        },
        "keywords": ["courage", "inner-strength", "bravery", "compassion"],
        "element": "Fire",
        "astrological": "Leo"
      },
      {
        "name": "The Hermit",
        "number": 9,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Soul searching, seeking inner guidance, solitude, self-reflection, inner wisdom",
          "reversed": "Isolation, loneliness, withdrawal, paranoia, refusing guidance, lost your way",
          "past": {
            "upright": "The Hermit in the past represents a period of introspection and soul-searching that led to important insights and personal growth.",
            "reversed": "The Hermit reversed in the past indicates a time of isolation or withdrawal that may have been excessive or prevented you from getting needed support."
          },
          "present": {
            "upright": "The Hermit in the present suggests you need to turn inward for answers and may benefit from some solitude to reflect on your path.",
            "reversed": "The Hermit reversed in the present warns against excessive isolation or suggests you're avoiding seeking help when you need guidance from others."
          },
          "future": {
            "upright": "The Hermit in the future indicates that a period of introspection and seeking inner wisdom will provide the guidance you need.",
            "reversed": "The Hermit reversed in the future warns of potential isolation or suggests you may lose your way if you don't seek appropriate guidance."
          },
          "yesNo": {
            "upright": "Maybe - you need to look within for the answer through reflection and meditation.",
            "reversed": "No - isolation or avoiding guidance will not lead to the right answer."
          }
        },
        "keywords": ["introspection", "searching", "guidance", "solitude"],
        "element": "Earth",
        "astrological": "Virgo"
      },
      {
        "name": "Wheel of Fortune",
        "number": 10,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Good luck, karma, life cycles, destiny, a turning point, fate",
          "reversed": "Bad luck, lack of control, clinging to control, unwelcome changes, setbacks",
          "past": {
            "upright": "The Wheel of Fortune in the past represents a significant turning point or stroke of luck that changed the course of your life for the better.",
            "reversed": "The Wheel of Fortune reversed in the past indicates a period of bad luck or unwelcome changes that created challenges you're still dealing with."
          },
          "present": {
            "upright": "The Wheel of Fortune in the present suggests you're at a turning point where positive changes and good fortune are coming into your life.",
            "reversed": "The Wheel of Fortune reversed in the present indicates you may be experiencing setbacks or trying to control outcomes that are beyond your influence."
          },
          "future": {
            "upright": "The Wheel of Fortune in the future promises that luck and positive changes are coming, often when you least expect them.",
            "reversed": "The Wheel of Fortune reversed in the future warns of potential setbacks or suggests you need to accept changes rather than resisting them."
          },
          "yesNo": {
            "upright": "Yes - luck and positive changes support your endeavor.",
            "reversed": "No - setbacks or resistance to change will hinder progress."
          }
        },
        "keywords": ["fate", "destiny", "change", "cycles"],
        "element": "Fire",
        "astrological": "Jupiter"
      },
      {
        "name": "Justice",
        "number": 11,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Justice, fairness, truth, cause and effect, law, balance, accountability",
          "reversed": "Unfairness, lack of accountability, dishonesty, bias, avoiding responsibility",
          "past": {
            "upright": "Justice in the past represents a time when fairness prevailed and you received what you deserved based on your actions and choices.",
            "reversed": "Justice reversed in the past indicates a period of unfairness or when you may have avoided taking responsibility for your actions."
          },
          "present": {
            "upright": "Justice in the present suggests that truth and fairness will prevail in your current situation, and you'll be held accountable for your choices.",
            "reversed": "Justice reversed in the present indicates unfairness, bias, or a tendency to avoid taking responsibility for your role in current circumstances."
          },
          "future": {
            "upright": "Justice in the future promises that balance will be restored and you'll receive fair treatment based on your actions and intentions.",
            "reversed": "Justice reversed in the future warns of potential unfairness or suggests you may face consequences for avoiding responsibility."
          },
          "yesNo": {
            "upright": "Yes - if your intentions are fair and just, the outcome will be positive.",
            "reversed": "No - unfairness, bias, or lack of accountability will prevent success."
          }
        },
        "keywords": ["justice", "karma", "consequence", "accountability"],
        "element": "Air",
        "astrological": "Libra"
      },
      {
        "name": "The Hanged Man",
        "number": 12,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Suspension, restriction, letting go, sacrifice, martyrdom, patience, new perspective",
          "reversed": "Delays, resistance, stalling, indecision, needless sacrifice, fear of sacrifice",
          "past": {
            "upright": "The Hanged Man in the past represents a time when you willingly sacrificed or let go of something to gain a new perspective or spiritual insight.",
            "reversed": "The Hanged Man reversed in the past indicates a period of unnecessary delays or resistance to making needed sacrifices that could have led to growth."
          },
          "present": {
            "upright": "The Hanged Man in the present suggests you need to pause, let go of control, and look at your situation from a different perspective.",
            "reversed": "The Hanged Man reversed in the present indicates you're resisting necessary changes or making needless sacrifices that aren't serving your growth."
          },
          "future": {
            "upright": "The Hanged Man in the future indicates that patience and willing sacrifice will lead to enlightenment and a breakthrough in understanding.",
            "reversed": "The Hanged Man reversed in the future warns of continued delays and stagnation if you don't change your approach or perspective."
          },
          "yesNo": {
            "upright": "Wait - patience and a new perspective are needed before moving forward.",
            "reversed": "No - delays and resistance are preventing progress."
          }
        },
        "keywords": ["sacrifice", "waiting", "letting-go", "perspective"],
        "element": "Water",
        "astrological": "Neptune"
      },
      {
        "name": "Death",
        "number": 13,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Endings, beginnings, change, transformation, transition, letting go, release",
          "reversed": "Resistance to change, personal transformation, inner purging, stagnation",
          "past": {
            "upright": "Death in the past represents a significant ending or transformation that, while possibly difficult, cleared the way for new growth and opportunities.",
            "reversed": "Death reversed in the past indicates resistance to necessary changes or transformation that may have led to stagnation or missed opportunities."
          },
          "present": {
            "upright": "Death in the present signals that a major transformation or ending is occurring, which will ultimately lead to renewal and new beginnings.",
            "reversed": "Death reversed in the present suggests you're resisting necessary changes or undergoing internal transformation that isn't yet visible externally."
          },
          "future": {
            "upright": "Death in the future promises that significant transformation and renewal are coming, requiring you to let go of what no longer serves you.",
            "reversed": "Death reversed in the future indicates that internal transformation is needed, or warns of stagnation if you continue to resist change."
          },
          "yesNo": {
            "upright": "Yes - but only after a significant transformation or ending of current circumstances.",
            "reversed": "No - resistance to change or internal transformation is needed first."
          }
        },
        "keywords": ["transformation", "endings", "change", "rebirth"],
        "element": "Water",
        "astrological": "Scorpio"
      },
      {
        "name": "Temperance",
        "number": 14,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Balance, moderation, patience, purpose, meaning, harmony, tranquility",
          "reversed": "Imbalance, excess, self-healing, re-alignment, hasty, lack of long-term vision",
          "past": {
            "upright": "Temperance in the past represents a time when you achieved balance and harmony through patience and moderation, leading to lasting positive outcomes.",
            "reversed": "Temperance reversed in the past indicates a period of imbalance or excess that may have caused disruption or required later correction."
          },
          "present": {
            "upright": "Temperance in the present encourages you to find balance and approach your current situation with patience and moderation.",
            "reversed": "Temperance reversed in the present suggests you're experiencing imbalance or excess that needs to be addressed through self-healing and realignment."
          },
          "future": {
            "upright": "Temperance in the future promises that patience and balance will lead to harmony and the achievement of your long-term goals.",
            "reversed": "Temperance reversed in the future warns of potential imbalance or suggests that internal healing and realignment will be necessary."
          },
          "yesNo": {
            "upright": "Yes - if you approach it with balance, patience, and moderation.",
            "reversed": "No - imbalance or excess will prevent successful outcomes."
          }
        },
        "keywords": ["balance", "moderation", "patience", "harmony"],
        "element": "Fire",
        "astrological": "Sagittarius"
      },
      {
        "name": "The Devil",
        "number": 15,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Bondage, addiction, sexuality, materialism, playfulness, temptation, restriction",
          "reversed": "Releasing limiting beliefs, exploring dark thoughts, detachment, freedom, reclaiming power",
          "past": {
            "upright": "The Devil in the past represents a time when you were bound by addictions, unhealthy relationships, or materialistic pursuits that limited your growth.",
            "reversed": "The Devil reversed in the past indicates a period when you successfully broke free from limiting beliefs or unhealthy patterns that were holding you back."
          },
          "present": {
            "upright": "The Devil in the present suggests you may be feeling trapped by addictions, toxic relationships, or material concerns that are limiting your potential.",
            "reversed": "The Devil reversed in the present indicates you're in the process of breaking free from limiting beliefs or unhealthy patterns and reclaiming your power."
          },
          "future": {
            "upright": "The Devil in the future warns of potential entrapment by temptations, addictions, or unhealthy relationships if you don't maintain awareness.",
            "reversed": "The Devil reversed in the future promises liberation from current limitations and the freedom that comes from releasing what no longer serves you."
          },
          "yesNo": {
            "upright": "No - bondage, temptation, or unhealthy attachments will prevent positive outcomes.",
            "reversed": "Yes - breaking free from limitations will lead to success and freedom."
          }
        },
        "keywords": ["bondage", "materialism", "ignorance", "hopelessness"],
        "element": "Earth",
        "astrological": "Capricorn"
      },
      {
        "name": "The Tower",
        "number": 16,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Sudden change, upheaval, chaos, revelation, awakening, destruction, liberation",
          "reversed": "Personal transformation, fear of change, averting disaster, delayed upheaval",
          "past": {
            "upright": "The Tower in the past represents a sudden upheaval or revelation that, while shocking, ultimately freed you from false foundations or illusions.",
            "reversed": "The Tower reversed in the past indicates you may have averted a major crisis or experienced internal transformation without external chaos."
          },
          "present": {
            "upright": "The Tower in the present signals that sudden change or revelation is occurring that will disrupt your current situation but ultimately lead to liberation.",
            "reversed": "The Tower reversed in the present suggests you're undergoing internal transformation or may be avoiding necessary changes that could prevent future upheaval."
          },
          "future": {
            "upright": "The Tower in the future warns of sudden upheaval or change that, while disruptive, will clear the way for a more authentic foundation.",
            "reversed": "The Tower reversed in the future indicates you may avoid external disaster through internal transformation or by addressing issues before they explode."
          },
          "yesNo": {
            "upright": "No - sudden upheaval or destruction will disrupt current plans.",
            "reversed": "Maybe - internal transformation may prevent disaster and allow for success."
          }
        },
        "keywords": ["upheaval", "awakening", "chaos", "revelation"],
        "element": "Fire",
        "astrological": "Mars"
      },
      {
        "name": "The Star",
        "number": 17,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Hope, faith, purpose, renewal, spirituality, healing, positivity, inspiration",
          "reversed": "Lack of faith, despair, self-trust, disconnection, negativity, hopelessness",
          "past": {
            "upright": "The Star in the past represents a time of healing, renewal, and restored faith that helped you recover from previous difficulties.",
            "reversed": "The Star reversed in the past indicates a period of despair or lack of faith that made it difficult to see positive possibilities."
          },
          "present": {
            "upright": "The Star in the present brings hope, healing, and spiritual renewal, encouraging you to have faith in your dreams and aspirations.",
            "reversed": "The Star reversed in the present suggests you're struggling with lack of faith or feeling disconnected from your spiritual purpose and hope."
          },
          "future": {
            "upright": "The Star in the future promises healing, renewal, and the fulfillment of your hopes and dreams through faith and spiritual connection.",
            "reversed": "The Star reversed in the future warns of potential despair or suggests you need to reconnect with your inner faith and spiritual purpose."
          },
          "yesNo": {
            "upright": "Yes - hope, faith, and positive energy support your endeavor.",
            "reversed": "No - lack of faith or negativity will prevent positive outcomes."
          }
        },
        "keywords": ["hope", "faith", "inspiration", "guidance"],
        "element": "Air",
        "astrological": "Aquarius"
      },
      {
        "name": "The Moon",
        "number": 18,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Illusion, fear, anxiety, subconscious, intuition, dreams, vagueness, deception",
          "reversed": "Release of fear, repressed emotion, inner confusion, self-deception, blocked intuition",
          "past": {
            "upright": "The Moon in the past represents a time of confusion, illusion, or anxiety when things were not as they seemed and intuition was needed to navigate.",
            "reversed": "The Moon reversed in the past indicates you were dealing with self-deception or blocked intuition that prevented you from seeing situations clearly."
          },
          "present": {
            "upright": "The Moon in the present suggests you're dealing with illusions, fears, or confusion that require you to trust your intuition to find the truth.",
            "reversed": "The Moon reversed in the present indicates you're releasing fears or beginning to see through illusions and self-deception that have been holding you back."
          },
          "future": {
            "upright": "The Moon in the future warns that things may not be as they seem, and you'll need to rely on intuition to navigate through confusion or deception.",
            "reversed": "The Moon reversed in the future promises clarity will come as fears are released and illusions are dissolved through inner work."
          },
          "yesNo": {
            "upright": "Unclear - illusions and confusion make it impossible to see the true answer right now.",
            "reversed": "Maybe - as fears are released and clarity emerges, the answer will become apparent."
          }
        },
        "keywords": ["illusion", "intuition", "dreams", "subconscious"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "The Sun",
        "number": 19,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Positivity, fun, warmth, success, vitality, enlightenment, happiness, optimism",
          "reversed": "Inner child, feeling down, overly optimistic, conceit, lack of success, sadness",
          "past": {
            "upright": "The Sun in the past represents a joyful, successful period when everything seemed to go right and you felt optimistic and energized.",
            "reversed": "The Sun reversed in the past indicates a time when you may have been overly optimistic or experienced disappointment that dimmed your natural enthusiasm."
          },
          "present": {
            "upright": "The Sun in the present brings joy, success, and positive energy, indicating that things are going well and you should celebrate your achievements.",
            "reversed": "The Sun reversed in the present suggests you may be feeling down or need to reconnect with your inner child and natural optimism."
          },
          "future": {
            "upright": "The Sun in the future promises happiness, success, and positive outcomes that will bring joy and fulfillment to your life.",
            "reversed": "The Sun reversed in the future suggests you may need to work on maintaining optimism or warns against being overly confident about outcomes."
          },
          "yesNo": {
            "upright": "Yes - positive energy and success strongly support your endeavor.",
            "reversed": "Maybe - temper optimism with realism to achieve the best outcome."
          }
        },
        "keywords": ["joy", "success", "positivity", "enlightenment"],
        "element": "Fire",
        "astrological": "Sun"
      },
      {
        "name": "Judgement",
        "number": 20,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Judgement, rebirth, inner calling, forgiveness, evaluation, awakening, redemption",
          "reversed": "Self-doubt, inner critic, ignoring the call, lack of self-awareness, harsh judgment",
          "past": {
            "upright": "Judgement in the past represents a time of spiritual awakening or important evaluation that led to personal transformation and rebirth.",
            "reversed": "Judgement reversed in the past indicates you may have ignored an important calling or been too harsh in judging yourself or others."
          },
          "present": {
            "upright": "Judgement in the present suggests you're experiencing a spiritual awakening or important evaluation that will lead to transformation and renewal.",
            "reversed": "Judgement reversed in the present indicates you're struggling with self-doubt or being overly critical rather than embracing forgiveness and growth."
          },
          "future": {
            "upright": "Judgement in the future promises spiritual awakening and the opportunity for redemption and rebirth through honest self-evaluation.",
            "reversed": "Judgement reversed in the future warns that self-doubt or harsh self-criticism could prevent you from answering an important inner calling."
          },
          "yesNo": {
            "upright": "Yes - spiritual awakening and honest evaluation support positive outcomes.",
            "reversed": "No - self-doubt and harsh judgment are blocking your path forward."
          }
        },
        "keywords": ["rebirth", "awakening", "judgment", "forgiveness"],
        "element": "Fire",
        "astrological": "Pluto"
      },
      {
        "name": "The World",
        "number": 21,
        "suit": "Major Arcana",
        "meanings": {
          "upright": "Completion, integration, accomplishment, travel, fulfillment, success, wholeness",
          "reversed": "Seeking personal closure, short-cuts, delays, lack of completion, stagnation",
          "past": {
            "upright": "The World in the past represents a time when you achieved a major goal or reached completion of an important cycle with great success and fulfillment.",
            "reversed": "The World reversed in the past indicates a missed opportunity for completion or achievement that may have left you feeling unfulfilled."
          },
          "present": {
            "upright": "The World in the present indicates you're achieving completion and success, having integrated all your experiences into wisdom and accomplishment.",
            "reversed": "The World reversed in the present suggests you're seeking closure or may be taking shortcuts that prevent true completion and fulfillment."
          },
          "future": {
            "upright": "The World in the future promises ultimate success, completion, and fulfillment of your goals through integration of all your experiences.",
            "reversed": "The World reversed in the future warns of potential delays in completion or suggests you need to address unfinished business before achieving success."
          },
          "yesNo": {
            "upright": "Yes - completion, success, and fulfillment strongly support your endeavor.",
            "reversed": "Not yet - more work or integration is needed before achieving completion."
          }
        },
        "keywords": ["completion", "accomplishment", "integration", "fulfillment"],
        "element": "Earth",
        "astrological": "Saturn"
      },
      {
        "name": "Ace of Wands",
        "number": 1,
        "suit": "Wands",
        "meanings": {
          "upright": "Inspiration, new opportunities, growth, potential, creative spark, new beginning",
          "reversed": "An emerging idea, lack of direction, distractions, delays, blocked creativity",
          "past": {
            "upright": "The Ace of Wands in the past represents a moment of inspiration or new opportunity that sparked creative growth and positive change.",
            "reversed": "The Ace of Wands reversed in the past indicates a missed creative opportunity or blocked inspiration that prevented new growth."
          },
          "present": {
            "upright": "The Ace of Wands in the present brings new creative opportunities and inspiration that have the potential for significant growth and success.",
            "reversed": "The Ace of Wands reversed in the present suggests creative blocks or distractions are preventing you from seizing new opportunities."
          },
          "future": {
            "upright": "The Ace of Wands in the future promises new creative opportunities and inspiration that will lead to exciting growth and development.",
            "reversed": "The Ace of Wands reversed in the future warns of potential creative blocks or delays that could prevent new opportunities from manifesting."
          },
          "yesNo": {
            "upright": "Yes - new opportunities and creative inspiration support your endeavor.",
            "reversed": "Not yet - creative blocks or lack of direction need to be addressed first."
          }
        },
        "keywords": ["inspiration", "opportunity", "growth", "potential"],
        "element": "Fire",
        "astrological": "Fire signs"
      },
      {
        "name": "Two of Wands",
        "number": 2,
        "suit": "Wands",
        "meanings": {
          "upright": "Future planning, making decisions, leaving comfort zone, taking control, personal power",
          "reversed": "Poor planning, lack of foresight, fear of unknown, lack of control, staying in comfort zone",
          "past": {
            "upright": "The Two of Wands in the past represents a time when you made important plans and decisions that required leaving your comfort zone.",
            "reversed": "The Two of Wands reversed in the past indicates poor planning or fear of the unknown that kept you stuck in your comfort zone."
          },
          "present": {
            "upright": "The Two of Wands in the present suggests you're in a planning phase, making important decisions about your future direction and taking control.",
            "reversed": "The Two of Wands reversed in the present indicates you may be struggling with planning or are afraid to leave your comfort zone."
          },
          "future": {
            "upright": "The Two of Wands in the future promises that careful planning and decisive action will lead to successful expansion beyond your current limits.",
            "reversed": "The Two of Wands reversed in the future warns that poor planning or fear of change could limit your potential for growth."
          },
          "yesNo": {
            "upright": "Yes - if you plan carefully and are willing to leave your comfort zone.",
            "reversed": "No - fear or poor planning will prevent success."
          }
        },
        "keywords": ["planning", "decisions", "control", "expansion"],
        "element": "Fire",
        "astrological": "Aries"
      },
      {
        "name": "Three of Wands",
        "number": 3,
        "suit": "Wands",
        "meanings": {
          "upright": "Progress, expansion, foresight, overseas opportunities, leadership, looking ahead",
          "reversed": "Playing small, lack of foresight, unexpected delays, lack of progress, frustration",
          "past": {
            "upright": "The Three of Wands in the past represents a time when your foresight and leadership led to expansion and progress beyond your initial expectations.",
            "reversed": "The Three of Wands reversed in the past indicates a period of delays or playing small that prevented you from achieving your full potential."
          },
          "present": {
            "upright": "The Three of Wands in the present indicates you're seeing progress and expansion in your endeavors, with opportunities extending beyond your current scope.",
            "reversed": "The Three of Wands reversed in the present suggests you may be playing small or experiencing unexpected delays that are frustrating your progress."
          },
          "future": {
            "upright": "The Three of Wands in the future promises expansion and progress through foresight and leadership, possibly involving distant opportunities.",
            "reversed": "The Three of Wands reversed in the future warns of potential delays or suggests you need to think bigger to achieve your goals."
          },
          "yesNo": {
            "upright": "Yes - expansion and progress strongly support your endeavor.",
            "reversed": "Delayed - obstacles or thinking too small are preventing immediate success."
          }
        },
        "keywords": ["expansion", "foresight", "leadership", "progress"],
        "element": "Fire",
        "astrological": "Aries"
      },
      {
        "name": "Four of Wands",
        "number": 4,
        "suit": "Wands",
        "meanings": {
          "upright": "Celebration, joy, harmony, relaxation, homecoming, achievement, stability",
          "reversed": "Personal celebration, inner harmony, conflict with others, instability, lack of support",
          "past": {
            "upright": "The Four of Wands in the past represents a time of celebration and achievement that brought joy and stability to your life.",
            "reversed": "The Four of Wands reversed in the past indicates personal celebration or inner harmony that may not have been shared or recognized by others."
          },
          "present": {
            "upright": "The Four of Wands in the present brings celebration, harmony, and stability, suggesting you've achieved something worth celebrating.",
            "reversed": "The Four of Wands reversed in the present suggests you're finding inner harmony but may be experiencing conflict or lack of support from others."
          },
          "future": {
            "upright": "The Four of Wands in the future promises celebration and achievement that will bring joy and stability to your life.",
            "reversed": "The Four of Wands reversed in the future indicates personal achievements that may not receive external recognition or celebration."
          },
          "yesNo": {
            "upright": "Yes - celebration and harmony support positive outcomes.",
            "reversed": "Yes personally - but external support may be lacking."
          }
        },
        "keywords": ["celebration", "harmony", "community", "achievement"],
        "element": "Fire",
        "astrological": "Aries"
      },
      {
        "name": "Five of Wands",
        "number": 5,
        "suit": "Wands",
        "meanings": {
          "upright": "Conflict, disagreements, competition, tension, diversity of ideas, struggle",
          "reversed": "Inner conflict, conflict avoidance, tension release, cooperation, agreement",
          "past": {
            "upright": "The Five of Wands in the past represents a time of conflict or competition that, while challenging, may have led to growth and new perspectives.",
            "reversed": "The Five of Wands reversed in the past indicates inner conflict or avoided confrontations that may have needed to be addressed."
          },
          "present": {
            "upright": "The Five of Wands in the present suggests you're dealing with conflict, competition, or disagreements that require navigation and resolution.",
            "reversed": "The Five of Wands reversed in the present indicates you're working through inner conflict or finding ways to avoid external confrontation."
          },
          "future": {
            "upright": "The Five of Wands in the future warns of potential conflicts or competition that will require skill and patience to navigate successfully.",
            "reversed": "The Five of Wands reversed in the future suggests inner resolution or the ability to find cooperation where there was once conflict."
          },
          "yesNo": {
            "upright": "Maybe - conflict and competition will make success challenging but not impossible.",
            "reversed": "Yes - inner resolution or cooperation will lead to positive outcomes."
          }
        },
        "keywords": ["conflict", "competition", "struggle", "disagreement"],
        "element": "Fire",
        "astrological": "Leo"
      },
      {
        "name": "Six of Wands",
        "number": 6,
        "suit": "Wands",
        "meanings": {
          "upright": "Success, public recognition, progress, self-confidence, pride, victory",
          "reversed": "Private achievement, personal definition of success, fall from grace, lack of recognition",
          "past": {
            "upright": "The Six of Wands in the past represents a time of success and public recognition that boosted your confidence and validated your efforts.",
            "reversed": "The Six of Wands reversed in the past indicates private achievements or a fall from grace that affected your confidence and recognition."
          },
          "present": {
            "upright": "The Six of Wands in the present brings success and recognition for your efforts, boosting your confidence and public standing.",
            "reversed": "The Six of Wands reversed in the present suggests you're achieving personal success but may not be receiving the recognition you deserve."
          },
          "future": {
            "upright": "The Six of Wands in the future promises success and public recognition that will validate your efforts and boost your confidence.",
            "reversed": "The Six of Wands reversed in the future indicates success defined by personal satisfaction rather than public recognition."
          },
          "yesNo": {
            "upright": "Yes - success and recognition strongly support your endeavor.",
            "reversed": "Yes personally - but don't expect external recognition or validation."
          }
        },
        "keywords": ["success", "recognition", "victory", "achievement"],
        "element": "Fire",
        "astrological": "Leo"
      },
      {
        "name": "Seven of Wands",
        "number": 7,
        "suit": "Wands",
        "meanings": {
          "upright": "Challenge, competition, protection, perseverance, taking a stand, defending position",
          "reversed": "Exhaustion, giving up, overwhelmed, lack of self-belief, avoiding conflict",
          "past": {
            "upright": "The Seven of Wands in the past represents a time when you successfully defended your position or beliefs against challenges and competition.",
            "reversed": "The Seven of Wands reversed in the past indicates a time when you may have given up or avoided defending what was important to you."
          },
          "present": {
            "upright": "The Seven of Wands in the present suggests you're facing challenges or competition and need to stand your ground and defend your position.",
            "reversed": "The Seven of Wands reversed in the present indicates you may be feeling overwhelmed or tempted to give up on defending what's important to you."
          },
          "future": {
            "upright": "The Seven of Wands in the future warns of challenges that will require you to persevere and defend your position against competition.",
            "reversed": "The Seven of Wands reversed in the future suggests you may need to avoid conflict or that exhaustion could lead to giving up too easily."
          },
          "yesNo": {
            "upright": "Yes - if you're willing to fight for it and defend your position.",
            "reversed": "No - exhaustion or avoiding conflict will prevent success."
          }
        },
        "keywords": ["challenge", "perseverance", "defense", "determination"],
        "element": "Fire",
        "astrological": "Leo"
      },
      {
        "name": "Eight of Wands",
        "number": 8,
        "suit": "Wands",
        "meanings": {
          "upright": "Swiftness, speed, progress, movement, quick decisions, travel, communication",
          "reversed": "Delays, frustration, resisting change, internal alignment, slowing down",
          "past": {
            "upright": "The Eight of Cups in the past represents a time when you walked away from a disappointing situation to seek deeper meaning and spiritual fulfillment.",
            "reversed": "The Eight of Cups reversed in the past indicates you may have stayed too long in an unfulfilling situation or drifted aimlessly without clear direction."
          },
          "present": {
            "upright": "The Eight of Cups in the present suggests you're feeling disappointed and considering walking away from something to seek deeper spiritual or emotional fulfillment.",
            "reversed": "The Eight of Cups reversed in the present indicates you're trying one more time or may be afraid to leave a situation that no longer serves you."
          },
          "future": {
            "upright": "The Eight of Cups in the future indicates you'll need to walk away from something unfulfilling to find deeper meaning and spiritual growth.",
            "reversed": "The Eight of Cups reversed in the future suggests you may stay longer than you should in an unfulfilling situation due to fear or indecision."
          },
          "yesNo": {
            "upright": "No - walking away and seeking something deeper is the better path.",
            "reversed": "Maybe - but don't stay in unfulfilling situations out of fear."
          }
        },
        "keywords": ["abandonment", "withdrawal", "spiritual-seeking", "disappointment"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Nine of Cups",
        "number": 9,
        "suit": "Cups",
        "meanings": {
          "upright": "Contentment, satisfaction, gratitude, wish fulfillment, pleasure, happiness",
          "reversed": "Inner happiness, materialism, dissatisfaction, indulgence, greed, misaligned desires",
          "past": {
            "upright": "The Nine of Cups in the past represents a time of great satisfaction and contentment when your wishes were fulfilled and happiness was abundant.",
            "reversed": "The Nine of Cups reversed in the past indicates a period of materialism or misaligned desires that led to dissatisfaction despite apparent success."
          },
          "present": {
            "upright": "The Nine of Cups in the present brings contentment and satisfaction, suggesting your wishes are being fulfilled and you have reason to be grateful.",
            "reversed": "The Nine of Cups reversed in the present indicates you may be focused on material pleasures or experiencing dissatisfaction despite having much."
          },
          "future": {
            "upright": "The Nine of Cups in the future promises wish fulfillment, contentment, and satisfaction that will bring genuine happiness and pleasure.",
            "reversed": "The Nine of Cups reversed in the future warns against materialism or suggests that inner happiness needs to be cultivated regardless of external circumstances."
          },
          "yesNo": {
            "upright": "Yes - satisfaction and wish fulfillment strongly support your endeavor.",
            "reversed": "Maybe - but examine if your desires are aligned with true happiness rather than materialism."
          }
        },
        "keywords": ["satisfaction", "contentment", "gratitude", "wish-fulfillment"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Ten of Cups",
        "number": 10,
        "suit": "Cups",
        "meanings": {
          "upright": "Divine love, blissful relationships, harmony, alignment, family happiness, emotional fulfillment",
          "reversed": "Disconnection, misaligned values, struggling relationships, disharmony, broken family",
          "past": {
            "upright": "The Ten of Cups in the past represents a time of perfect harmony and emotional fulfillment in relationships and family life.",
            "reversed": "The Ten of Cups reversed in the past indicates family or relationship struggles that created disconnection and misaligned values."
          },
          "present": {
            "upright": "The Ten of Cups in the present brings harmony, emotional fulfillment, and divine love in your relationships and family connections.",
            "reversed": "The Ten of Cups reversed in the present suggests disconnection in relationships or misaligned values that are creating disharmony."
          },
          "future": {
            "upright": "The Ten of Cups in the future promises divine love, perfect harmony, and complete emotional fulfillment in your relationships and family life.",
            "reversed": "The Ten of Cups reversed in the future warns of potential relationship struggles or the need to realign values to create harmony."
          },
          "yesNo": {
            "upright": "Yes - harmony and emotional fulfillment strongly support your endeavor.",
            "reversed": "No - relationship disharmony or misaligned values will create obstacles."
          }
        },
        "keywords": ["harmony", "family", "fulfillment", "divine-love"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Page of Cups",
        "number": 11,
        "suit": "Cups",
        "meanings": {
          "upright": "Creative opportunities, intuitive messages, curiosity, possibility, dreamer, sensitivity",
          "reversed": "New ideas, doubting intuition, creative blocks, emotional immaturity, moodiness",
          "past": {
            "upright": "The Page of Cups in the past represents a time of creative inspiration and intuitive messages that opened up new emotional and artistic possibilities.",
            "reversed": "The Page of Cups reversed in the past indicates creative blocks or emotional immaturity that prevented you from fully embracing new opportunities."
          },
          "present": {
            "upright": "The Page of Cups in the present brings creative opportunities and intuitive messages that inspire curiosity and open up new possibilities.",
            "reversed": "The Page of Cups reversed in the present suggests you may be doubting your intuition or experiencing creative blocks that need attention."
          },
          "future": {
            "upright": "The Page of Cups in the future promises creative inspiration and intuitive guidance that will lead to new emotional and artistic discoveries.",
            "reversed": "The Page of Cups reversed in the future indicates potential creative blocks or suggests you need to trust your intuition more fully."
          },
          "yesNo": {
            "upright": "Yes - creative inspiration and intuitive guidance support your endeavor.",
            "reversed": "Maybe - but trust your intuition and work through creative blocks first."
          }
        },
        "keywords": ["creativity", "intuition", "messages", "possibility"],
        "element": "Water",
        "astrological": "Earth signs"
      },
      {
        "name": "Knight of Cups",
        "number": 12,
        "suit": "Cups",
        "meanings": {
          "upright": "Creativity, romance, charm, imagination, beauty, artistic ventures, following the heart",
          "reversed": "Overactive imagination, unrealistic, jealousy, moodiness, disappointment, frustration",
          "past": {
            "upright": "The Knight of Cups in the past represents a time of romantic pursuit or creative ventures guided by imagination and following your heart.",
            "reversed": "The Knight of Cups reversed in the past indicates disappointment in romance or creative pursuits due to unrealistic expectations or moodiness."
          },
          "present": {
            "upright": "The Knight of Cups in the present encourages you to follow your heart in romantic or creative pursuits with charm and imagination.",
            "reversed": "The Knight of Cups reversed in the present suggests your imagination may be overactive or you're experiencing jealousy and unrealistic expectations."
          },
          "future": {
            "upright": "The Knight of Cups in the future promises romantic or creative opportunities that will allow you to follow your heart and express your imagination.",
            "reversed": "The Knight of Cups reversed in the future warns of potential disappointment due to unrealistic expectations or overactive imagination."
          },
          "yesNo": {
            "upright": "Yes - following your heart and creative imagination will lead to success.",
            "reversed": "No - unrealistic expectations or moodiness will prevent positive outcomes."
          }
        },
        "keywords": ["romance", "charm", "creativity", "imagination"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "Queen of Cups",
        "number": 13,
        "suit": "Cups",
        "meanings": {
          "upright": "Compassionate, caring, emotionally stable, intuitive, in flow, psychic abilities",
          "reversed": "Inner feelings, self-care, self-love, co-dependency, giving too much, martyrdom",
          "past": {
            "upright": "The Queen of Cups in the past represents a time when your compassion and emotional stability provided caring support to others while maintaining inner flow.",
            "reversed": "The Queen of Cups reversed in the past indicates you may have given too much to others at your own expense or struggled with co-dependency."
          },
          "present": {
            "upright": "The Queen of Cups in the present brings compassionate wisdom and emotional stability, encouraging you to trust your intuitive and psychic abilities.",
            "reversed": "The Queen of Cups reversed in the present suggests you need to focus on self-care and avoid giving too much to others at your own expense."
          },
          "future": {
            "upright": "The Queen of Cups in the future promises emotional mastery and the ability to provide compassionate support while maintaining your own emotional stability.",
            "reversed": "The Queen of Cups reversed in the future indicates a need to address co-dependency patterns and focus more on self-love and care."
          },
          "yesNo": {
            "upright": "Yes - compassion and emotional wisdom strongly support your endeavor.",
            "reversed": "Maybe - but focus on self-care and avoid giving too much to others."
          }
        },
        "keywords": ["compassion", "intuition", "emotional-stability", "caring"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "King of Cups",
        "number": 14,
        "suit": "Cups",
        "meanings": {
          "upright": "Emotional balance, compassionate leader, diplomacy, wisdom, calm, emotional maturity",
          "reversed": "Self-compassion, inner feelings, moodiness, emotional manipulation, lacking emotional control",
          "past": {
            "upright": "The King of Cups in the past represents a time when emotional maturity and balanced leadership helped you navigate challenges with wisdom and diplomacy.",
            "reversed": "The King of Cups reversed in the past indicates emotional instability or manipulation that may have damaged relationships or leadership effectiveness."
          },
          "present": {
            "upright": "The King of Cups in the present brings emotional balance and wise leadership, encouraging you to approach situations with compassion and diplomatic skill.",
            "reversed": "The King of Cups reversed in the present suggests you may be struggling with emotional control or need to develop more self-compassion."
          },
          "future": {
            "upright": "The King of Cups in the future promises emotional mastery and the ability to lead with wisdom, compassion, and diplomatic balance.",
            "reversed": "The King of Cups reversed in the future warns of potential emotional instability or suggests you need to work on self-compassion and emotional control."
          },
          "yesNo": {
            "upright": "Yes - emotional wisdom and balanced leadership strongly support success.",
            "reversed": "Maybe - but work on emotional stability and avoid manipulation."
          }
        },
        "keywords": ["emotional-balance", "compassion", "wisdom", "diplomacy"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "Ace of Swords",
        "number": 1,
        "suit": "Swords",
        "meanings": {
          "upright": "Breakthrough, clarity, sharp mind, new ideas, mental clarity, communication, truth",
          "reversed": "Inner clarity, re-thinking, clouded judgment, lack of clarity, confusion, miscommunication",
          "past": {
            "upright": "The Ace of Swords in the past represents a moment of breakthrough or mental clarity that brought new ideas and clear communication.",
            "reversed": "The Ace of Swords reversed in the past indicates confusion or clouded judgment that prevented clear thinking and effective communication."
          },
          "present": {
            "upright": "The Ace of Swords in the present brings mental breakthrough and clarity, offering new ideas and the power of clear communication and truth.",
            "reversed": "The Ace of Swords reversed in the present suggests you need inner clarity or are experiencing confusion that clouds your judgment."
          },
          "future": {
            "upright": "The Ace of Swords in the future promises breakthrough moments and mental clarity that will bring new ideas and powerful communication.",
            "reversed": "The Ace of Swords reversed in the future indicates potential confusion or suggests you need to work on developing inner clarity."
          },
          "yesNo": {
            "upright": "Yes - clarity and breakthrough thinking strongly support your endeavor.",
            "reversed": "Not yet - confusion or lack of clarity need to be addressed first."
          }
        },
        "keywords": ["clarity", "breakthrough", "truth", "communication"],
        "element": "Air",
        "astrological": "Air signs"
      },
      {
        "name": "Two of Swords",
        "number": 2,
        "suit": "Swords",
        "meanings": {
          "upright": "Difficult decisions, weighing options, an impasse, avoidance, denial, stalemate",
          "reversed": "Indecision, confusion, information overload, hesitation, anxiety, too many options",
          "past": {
            "upright": "The Two of Swords in the past represents a time when you faced difficult decisions or reached an impasse that required careful consideration.",
            "reversed": "The Two of Swords reversed in the past indicates a period of indecision or information overload that created anxiety and hesitation."
          },
          "present": {
            "upright": "The Two of Swords in the present suggests you're facing a difficult decision or stalemate that requires weighing your options carefully.",
            "reversed": "The Two of Swords reversed in the present indicates confusion and indecision, possibly due to too much information or anxiety about choosing."
          },
          "future": {
            "upright": "The Two of Swords in the future warns of difficult decisions or potential stalemates that will require careful consideration and patience.",
            "reversed": "The Two of Swords reversed in the future suggests continued indecision or information overload that may create anxiety and hesitation."
          },
          "yesNo": {
            "upright": "Unclear - you're at an impasse and need more information to make the right decision.",
            "reversed": "No - indecision and confusion will prevent you from moving forward effectively."
          }
        },
        "keywords": ["difficult-decisions", "stalemate", "avoidance", "impasse"],
        "element": "Air",
        "astrological": "Libra"
      },
      {
        "name": "Three of Swords",
        "number": 3,
        "suit": "Swords",
        "meanings": {
          "upright": "Heartbreak, emotional pain, sorrow, grief, hurt, trauma, separation, betrayal",
          "reversed": "Negative self-talk, releasing pain, optimism, forgiveness, healing, recovery",
          "past": {
            "upright": "The Three of Swords in the past represents a time of heartbreak or emotional trauma that caused significant pain and sorrow.",
            "reversed": "The Three of Swords reversed in the past indicates you began healing from emotional pain or learned to forgive and release hurt."
          },
          "present": {
            "upright": "The Three of Swords in the present suggests you're experiencing heartbreak, emotional pain, or dealing with betrayal and separation.",
            "reversed": "The Three of Swords reversed in the present indicates you're healing from emotional pain and working on forgiveness and recovery."
          },
          "future": {
            "upright": "The Three of Swords in the future warns of potential heartbreak or emotional pain that will require time and support to heal.",
            "reversed": "The Three of Swords reversed in the future promises healing from current emotional pain and the ability to move forward with optimism."
          },
          "yesNo": {
            "upright": "No - heartbreak and emotional pain will prevent positive outcomes.",
            "reversed": "Yes - healing and forgiveness will lead to recovery and new possibilities."
          }
        },
        "keywords": ["heartbreak", "sorrow", "grief", "betrayal"],
        "element": "Air",
        "astrological": "Libra"
      },
      {
        "name": "Four of Swords",
        "number": 4,
        "suit": "Swords",
        "meanings": {
          "upright": "Rest, relaxation, peace, meditation, contemplation, mental rest, recovery",
          "reversed": "Exhaustion, burnout, deep contemplation, stagnation, restlessness, awakening",
          "past": {
            "upright": "The Four of Swords in the past represents a time of necessary rest and contemplation that allowed for mental recovery and peace.",
            "reversed": "The Four of Swords reversed in the past indicates exhaustion or burnout that may have led to stagnation or restless energy."
          },
          "present": {
            "upright": "The Four of Swords in the present suggests you need rest, meditation, and mental peace to recover from recent challenges or stress.",
            "reversed": "The Four of Swords reversed in the present indicates you may be experiencing burnout or restlessness that prevents proper mental rest."
          },
          "future": {
            "upright": "The Four of Swords in the future promises a period of rest and contemplation that will bring mental clarity and peaceful recovery.",
            "reversed": "The Four of Swords reversed in the future warns of potential burnout or suggests you need to address restlessness to find peace."
          },
          "yesNo": {
            "upright": "Wait - rest and contemplation are needed before moving forward.",
            "reversed": "No - burnout or restlessness will prevent successful outcomes."
          }
        },
        "keywords": ["rest", "meditation", "contemplation", "recovery"],
        "element": "Air",
        "astrological": "Libra"
      },
      {
        "name": "Five of Swords",
        "number": 5,
        "suit": "Swords",
        "meanings": {
          "upright": "Conflict, dishonor, winning at all costs, betrayal, revenge, self-interest, defeat",
          "reversed": "Reconciliation, making amends, past resentment, desire to reconcile, forgiveness",
          "past": {
            "upright": "The Five of Swords in the past represents a conflict where winning came at a cost, possibly involving betrayal or dishonor.",
            "reversed": "The Five of Swords reversed in the past indicates reconciliation or making amends after previous conflicts and resentments."
          },
          "present": {
            "upright": "The Five of Swords in the present suggests you're involved in conflict where winning may come at too high a cost or involve betrayal.",
            "reversed": "The Five of Swords reversed in the present indicates a desire to reconcile and make amends for past conflicts or resentments."
          },
          "future": {
            "upright": "The Five of Swords in the future warns of potential conflicts where victory may be hollow or come at the expense of relationships.",
            "reversed": "The Five of Swords reversed in the future promises opportunities for reconciliation and healing from past conflicts through forgiveness."
          },
          "yesNo": {
            "upright": "No - conflict and winning at all costs will create more problems than solutions.",
            "reversed": "Yes - reconciliation and forgiveness will lead to positive outcomes."
          }
        },
        "keywords": ["conflict", "betrayal", "defeat", "revenge"],
        "element": "Air",
        "astrological": "Aquarius"
      },
      {
        "name": "Six of Swords",
        "number": 6,
        "suit": "Swords",
        "meanings": {
          "upright": "Transition, change, rite of passage, moving on, leaving behind, mental healing",
          "reversed": "Personal transition, resistance to change, unfinished business, emotional baggage",
          "past": {
            "upright": "The Six of Swords in the past represents a significant transition where you successfully moved on from difficulties toward calmer waters.",
            "reversed": "The Six of Swords reversed in the past indicates resistance to necessary changes or carrying emotional baggage from previous experiences."
          },
          "present": {
            "upright": "The Six of Swords in the present suggests you're in transition, moving away from difficulties toward a more peaceful and stable situation.",
            "reversed": "The Six of Swords reversed in the present indicates you may be resisting necessary changes or dealing with unfinished emotional business."
          },
          "future": {
            "upright": "The Six of Swords in the future promises successful transition and movement toward calmer, more stable circumstances.",
            "reversed": "The Six of Swords reversed in the future suggests personal transition work is needed, or warns against carrying emotional baggage forward."
          },
          "yesNo": {
            "upright": "Yes - transition and moving forward will lead to positive outcomes.",
            "reversed": "Maybe - but address unfinished business and emotional baggage first."
          }
        },
        "keywords": ["transition", "moving-on", "change", "healing"],
        "element": "Air",
        "astrological": "Aquarius"
      },
      {
        "name": "Seven of Swords",
        "number": 7,
        "suit": "Swords",
        "meanings": {
          "upright": "Deception, betrayal, getting away with something, acting strategically, theft, cunning",
          "reversed": "Imposter syndrome, self-deception, keeping secrets, getting caught, coming clean",
          "past": {
            "upright": "The Seven of Swords in the past represents a time when deception or strategic thinking was involved, possibly getting away with something questionable.",
            "reversed": "The Seven of Swords reversed in the past indicates self-deception or imposter syndrome that may have held you back or caused you to keep secrets."
          },
          "present": {
            "upright": "The Seven of Swords in the present suggests deception or betrayal may be occurring, or you may be acting strategically in a cunning way.",
            "reversed": "The Seven of Swords reversed in the present indicates you may be experiencing imposter syndrome or keeping secrets that need to be addressed."
          },
          "future": {
            "upright": "The Seven of Swords in the future warns of potential deception or betrayal, or suggests strategic thinking may be necessary.",
            "reversed": "The Seven of Swords reversed in the future indicates you may need to come clean about secrets or address feelings of being an imposter."
          },
          "yesNo": {
            "upright": "No - deception or betrayal will prevent honest success.",
            "reversed": "Maybe - but address imposter syndrome and stop keeping harmful secrets."
          }
        },
        "keywords": ["deception", "betrayal", "cunning", "strategy"],
        "element": "Air",
        "astrological": "Aquarius"
      },
      {
        "name": "Eight of Swords",
        "number": 8,
        "suit": "Swords",
        "meanings": {
          "upright": "Negative thinking, restricted freedom, trapped, victim mentality, powerlessness, paralysis",
          "reversed": "Self-acceptance, new perspective, freedom, release, empowerment, inner critic",
          "past": {
            "upright": "The Eight of Swords in the past represents a time when negative thinking or victim mentality left you feeling trapped and powerless.",
            "reversed": "The Eight of Swords reversed in the past indicates you found freedom from limiting beliefs and gained a new perspective on your power."
          },
          "present": {
            "upright": "The Eight of Swords in the present suggests you're feeling trapped by negative thinking or circumstances, but the restrictions may be self-imposed.",
            "reversed": "The Eight of Swords reversed in the present indicates you're gaining freedom from limiting beliefs and finding empowerment through self-acceptance."
          },
          "future": {
            "upright": "The Eight of Swords in the future warns of potential mental traps or victim mentality that could leave you feeling powerless and restricted.",
            "reversed": "The Eight of Swords reversed in the future promises freedom from current limitations and the development of a more empowered perspective."
          },
          "yesNo": {
            "upright": "No - negative thinking and feeling trapped will prevent positive outcomes.",
            "reversed": "Yes - freedom from limiting beliefs and self-acceptance will lead to success."
          }
        },
        "keywords": ["trapped", "restricted", "negative-thinking", "powerlessness"],
        "element": "Air",
        "astrological": "Gemini"
      },
      {
        "name": "Nine of Swords",
        "number": 9,
        "suit": "Swords",
        "meanings": {
          "upright": "Anxiety, worry, fear, depression, nightmares, negative thinking, despair",
          "reversed": "Inner turmoil, deep-seated fears, secrets, releasing anxiety, asking for help",
          "past": {
            "upright": "The Nine of Swords in the past represents a time of intense anxiety, worry, or depression that may have caused sleepless nights and despair.",
            "reversed": "The Nine of Swords reversed in the past indicates you began addressing deep-seated fears or found ways to release anxiety and ask for help."
          },
          "present": {
            "upright": "The Nine of Swords in the present suggests you're experiencing anxiety, worry, or negative thinking that may be causing sleeplessness and despair.",
            "reversed": "The Nine of Swords reversed in the present indicates you're working through inner turmoil and may be ready to release anxiety or seek help."
          },
          "future": {
            "upright": "The Nine of Swords in the future warns of potential anxiety or worry that could lead to depression and negative thinking patterns.",
            "reversed": "The Nine of Swords reversed in the future promises relief from current anxiety and the courage to address deep-seated fears."
          },
          "yesNo": {
            "upright": "No - anxiety and negative thinking will prevent positive outcomes.",
            "reversed": "Maybe - if you address inner turmoil and seek help for anxiety."
          }
        },
        "keywords": ["anxiety", "worry", "nightmares", "despair"],
        "element": "Air",
        "astrological": "Gemini"
      },
      {
        "name": "Ten of Swords",
        "number": 10,
        "suit": "Swords",
        "meanings": {
          "upright": "Painful endings, deep wounds, betrayal, loss, crisis, hitting rock bottom, backstabbing",
          "reversed": "Recovery, regeneration, resisting an inevitable end, surviving disaster, learning from failure",
          "past": {
            "upright": "The Ten of Swords in the past represents a painful ending or betrayal that left deep wounds but cleared the way for new beginnings.",
            "reversed": "The Ten of Swords reversed in the past indicates you survived a crisis and began the process of recovery and regeneration from failure."
          },
          "present": {
            "upright": "The Ten of Swords in the present suggests you're experiencing a painful ending or betrayal, but this crisis will ultimately lead to renewal.",
            "reversed": "The Ten of Swords reversed in the present indicates you're recovering from a crisis and learning valuable lessons from recent failures."
          },
          "future": {
            "upright": "The Ten of Swords in the future warns of a painful ending or crisis that, while devastating, will clear the way for complete renewal.",
            "reversed": "The Ten of Swords reversed in the future promises recovery from current difficulties and the wisdom gained from surviving challenges."
          },
          "yesNo": {
            "upright": "No - a painful ending or crisis will prevent success in the current form.",
            "reversed": "Yes - recovery and learning from failure will lead to eventual success."
          }
        },
        "keywords": ["painful-endings", "betrayal", "crisis", "rock-bottom"],
        "element": "Air",
        "astrological": "Gemini"
      },
      {
        "name": "Page of Swords",
        "number": 11,
        "suit": "Swords",
        "meanings": {
          "upright": "Curiosity, restlessness, mental energy, vigilance, new ideas, quick thinking, communication",
          "reversed": "Self-expression, all talk and no action, lack of planning, scatterbrained, haste",
          "past": {
            "upright": "The Page of Swords in the past represents a time of curiosity and mental energy that brought new ideas and quick thinking to your situation.",
            "reversed": "The Page of Swords reversed in the past indicates scattered thinking or being all talk with no action that prevented progress."
          },
          "present": {
            "upright": "The Page of Swords in the present brings curiosity and mental energy, encouraging vigilance and the exploration of new ideas.",
            "reversed": "The Page of Swords reversed in the present suggests you may be scattered or need to move from talking to taking action."
          },
          "future": {
            "upright": "The Page of Swords in the future promises new ideas and mental energy that will require quick thinking and clear communication.",
            "reversed": "The Page of Swords reversed in the future warns against being scattered or suggests you need better planning before taking action."
          },
          "yesNo": {
            "upright": "Yes - curiosity and new ideas will lead to positive discoveries.",
            "reversed": "Maybe - but move from planning to action and avoid scattered thinking."
          }
        },
        "keywords": ["curiosity", "new-ideas", "communication", "vigilance"],
        "element": "Air",
        "astrological": "Earth signs"
      },
      {
        "name": "Knight of Swords",
        "number": 12,
        "suit": "Swords",
        "meanings": {
          "upright": "Ambitious, action-oriented, driven to succeed, fast-thinking, impatient, aggressive",
          "reversed": "Restless, unfocused, impulsive, burn-out, scattered energy, acting without thinking",
          "past": {
            "upright": "The Knight of Swords in the past represents a time of ambitious action and driven pursuit of goals with fast thinking and determination.",
            "reversed": "The Knight of Swords reversed in the past indicates impulsive actions or scattered energy that led to burnout or unfocused efforts."
          },
          "present": {
            "upright": "The Knight of Swords in the present brings ambitious energy and drive to succeed, encouraging fast-thinking and determined action.",
            "reversed": "The Knight of Swords reversed in the present suggests you may be acting impulsively or experiencing scattered energy that needs focus."
          },
          "future": {
            "upright": "The Knight of Swords in the future promises ambitious action and determined pursuit of goals through fast thinking and focused drive.",
            "reversed": "The Knight of Swords reversed in the future warns of potential burnout or impulsive actions that could scatter your energy."
          },
          "yesNo": {
            "upright": "Yes - ambitious action and determination will lead to success.",
            "reversed": "Maybe - but avoid impulsive actions and focus your scattered energy."
          }
        },
        "keywords": ["ambition", "action", "drive", "impatience"],
        "element": "Air",
        "astrological": "Air signs"
      },
      {
        "name": "Queen of Swords",
        "number": 13,
        "suit": "Swords",
        "meanings": {
          "upright": "Independence, unbiased judgment, clear boundaries, direct communication, sharp wit",
          "reversed": "Overly-emotional, easily influenced, harsh judgment, lack of empathy, cold, cruel",
          "past": {
            "upright": "The Queen of Swords in the past represents a time when independence and clear judgment helped you make important decisions with wisdom.",
            "reversed": "The Queen of Swords reversed in the past indicates harsh judgment or lack of empathy that may have damaged relationships."
          },
          "present": {
            "upright": "The Queen of Swords in the present encourages independence and unbiased judgment, using clear communication and sharp wit.",
            "reversed": "The Queen of Swords reversed in the present suggests you may be too harsh in judgment or lacking empathy in your interactions."
          },
          "future": {
            "upright": "The Queen of Swords in the future promises success through independence, clear boundaries, and wise judgment backed by sharp intelligence.",
            "reversed": " of Wands in the past represents a time of rapid progress and swift movement that brought quick positive changes to your life.",
            "reversed": "The Eight of Wands reversed in the past indicates delays or resistance to change that slowed your progress during that period."
          },
          "present": {
            "upright": "The Eight of Wands in the present brings swift progress and rapid movement, suggesting things are moving quickly in a positive direction.",
            "reversed": "The Eight of Wands reversed in the present indicates delays or frustration with the pace of progress, or a need to slow down and align internally."
          },
          "future": {
            "upright": "The Eight of Wands in the future promises rapid progress and swift positive changes that will accelerate your journey toward your goals.",
            "reversed": "The Eight of Wands reversed in the future warns of potential delays or suggests you need to slow down to ensure proper alignment."
          },
          "yesNo": {
            "upright": "Yes - swift progress and rapid movement support quick positive outcomes.",
            "reversed": "Delayed - obstacles or the need for internal alignment will slow progress."
          }
        },
        "keywords": ["speed", "progress", "movement", "communication"],
        "element": "Fire",
        "astrological": "Sagittarius"
      },
      {
        "name": "Nine of Wands",
        "number": 9,
        "suit": "Wands",
        "meanings": {
          "upright": "Persistence, courage, resilience, determination, test of faith, boundaries",
          "reversed": "Inner resources, struggle, overwhelm, defensive, paranoia, giving up",
          "past": {
            "upright": "The Nine of Wands in the past represents a time when your persistence and resilience helped you overcome significant challenges and tests.",
            "reversed": "The Nine of Wands reversed in the past indicates a period of struggle or overwhelm that may have led to defensive behavior or giving up."
          },
          "present": {
            "upright": "The Nine of Wands in the present suggests you're being tested but have the resilience and determination to persist through current challenges.",
            "reversed": "The Nine of Wands reversed in the present indicates you may be feeling overwhelmed or defensive, or struggling to maintain your boundaries."
          },
          "future": {
            "upright": "The Nine of Wands in the future promises that persistence and courage will see you through upcoming tests and challenges to ultimate success.",
            "reversed": "The Nine of Wands reversed in the future warns that overwhelm or defensive attitudes could lead to giving up when success is near."
          },
          "yesNo": {
            "upright": "Yes - persistence and resilience will lead to success despite challenges.",
            "reversed": "Maybe - but only if you can overcome feelings of overwhelm and defensiveness."
          }
        },
        "keywords": ["persistence", "resilience", "courage", "boundaries"],
        "element": "Fire",
        "astrological": "Sagittarius"
      },
      {
        "name": "Ten of Wands",
        "number": 10,
        "suit": "Wands",
        "meanings": {
          "upright": "Burden, extra responsibility, hard work, completion, achievement, overwhelming duties",
          "reversed": "Release, delegation, asking for help, lightening the load, burnout avoidance",
          "past": {
            "upright": "The Ten of Wands in the past represents a time when you carried heavy burdens or responsibilities that, while overwhelming, led to significant achievement.",
            "reversed": "The Ten of Wands reversed in the past indicates you learned to delegate or release burdens that were overwhelming your capacity."
          },
          "present": {
            "upright": "The Ten of Wands in the present suggests you're carrying heavy responsibilities or burdens that are close to overwhelming but near completion.",
            "reversed": "The Ten of Wands reversed in the present indicates you're learning to delegate or release some of your burdens to avoid burnout."
          },
          "future": {
            "upright": "The Ten of Wands in the future warns of increasing responsibilities or burdens that will require endurance to carry through to completion.",
            "reversed": "The Ten of Wands reversed in the future promises relief from current burdens through delegation or the completion of overwhelming responsibilities."
          },
          "yesNo": {
            "upright": "Yes - but it will require carrying heavy burdens and responsibilities to achieve success.",
            "reversed": "Yes - if you learn to delegate and avoid taking on too much yourself."
          }
        },
        "keywords": ["burden", "responsibility", "hard-work", "completion"],
        "element": "Fire",
        "astrological": "Sagittarius"
      },
      {
        "name": "Page of Wands",
        "number": 11,
        "suit": "Wands",
        "meanings": {
          "upright": "Inspiration, ideas, discovery, limitless potential, free spirit, adventure, enthusiasm",
          "reversed": "Lack of direction, procrastination, creating conflict, uninspired, close-minded",
          "past": {
            "upright": "The Page of Wands in the past represents a time of discovery and inspiration that opened up new possibilities and adventures.",
            "reversed": "The Page of Wands reversed in the past indicates a period of procrastination or lack of direction that prevented exploration of new ideas."
          },
          "present": {
            "upright": "The Page of Wands in the present brings inspiration and new ideas with limitless potential for adventure and discovery.",
            "reversed": "The Page of Wands reversed in the present suggests you may be lacking direction or procrastinating on pursuing inspiring new ideas."
          },
          "future": {
            "upright": "The Page of Wands in the future promises inspiring discoveries and adventures that will open up new possibilities for growth.",
            "reversed": "The Page of Wands reversed in the future warns of potential procrastination or close-mindedness that could limit your opportunities."
          },
          "yesNo": {
            "upright": "Yes - inspiration and adventure support your endeavor.",
            "reversed": "Not yet - lack of direction or procrastination need to be addressed first."
          }
        },
        "keywords": ["inspiration", "discovery", "adventure", "potential"],
        "element": "Fire",
        "astrological": "Earth signs"
      },
      {
        "name": "Knight of Wands",
        "number": 12,
        "suit": "Wands",
        "meanings": {
          "upright": "Action, adventure, fearlessness, energy, impulsiveness, haste, recklessness",
          "reversed": "Passion project, haste, scattered energy, delays, frustration, burn out",
          "past": {
            "upright": "The Knight of Wands in the past represents a time of bold action and adventure that brought excitement but may have been somewhat reckless.",
            "reversed": "The Knight of Wands reversed in the past indicates scattered energy or haste that led to delays or frustration in your endeavors."
          },
          "present": {
            "upright": "The Knight of Wands in the present brings energy and fearless action, encouraging you to pursue your goals with passion and adventure.",
            "reversed": "The Knight of Wands reversed in the present suggests you may be acting with too much haste or experiencing scattered energy and frustration."
          },
          "future": {
            "upright": "The Knight of Wands in the future promises bold action and adventurous energy that will propel you forward, though caution against recklessness is advised.",
            "reversed": "The Knight of Wands reversed in the future warns of potential burnout or delays caused by scattered energy and impulsive actions."
          },
          "yesNo": {
            "upright": "Yes - bold action and passionate energy will lead to success.",
            "reversed": "Maybe - but avoid haste and scattered energy that could lead to burnout."
          }
        },
        "keywords": ["action", "adventure", "energy", "impulsiveness"],
        "element": "Fire",
        "astrological": "Fire signs"
      },
      {
        "name": "Queen of Wands",
        "number": 13,
        "suit": "Wands",
        "meanings": {
          "upright": "Courage, confidence, independence, social butterfly, determination, warmth",
          "reversed": "Self-respect, self-confidence, introverted, re-establish sense of self, demanding",
          "past": {
            "upright": "The Queen of Wands in the past represents a time when your confidence and determination led to social success and warm relationships.",
            "reversed": "The Queen of Wands reversed in the past indicates a period when you may have struggled with self-confidence or been overly demanding of others."
          },
          "present": {
            "upright": "The Queen of Wands in the present brings confidence, warmth, and determination, encouraging you to take charge with grace and social awareness.",
            "reversed": "The Queen of Wands reversed in the present suggests you need to rebuild self-confidence or may be being too demanding or introverted."
          },
          "future": {
            "upright": "The Queen of Wands in the future promises success through confidence, warmth, and determined leadership that attracts others to your cause.",
            "reversed": "The Queen of Wands reversed in the future indicates a need to work on self-respect and confidence while avoiding being overly demanding."
          },
          "yesNo": {
            "upright": "Yes - confidence and determination strongly support your success.",
            "reversed": "Maybe - but work on self-confidence and avoid being overly demanding."
          }
        },
        "keywords": ["confidence", "courage", "determination", "warmth"],
        "element": "Fire",
        "astrological": "Fire signs"
      },
      {
        "name": "King of Wands",
        "number": 14,
        "suit": "Wands",
        "meanings": {
          "upright": "Natural leader, vision, entrepreneur, honour, assertiveness, boldness, optimism",
          "reversed": "Impulsiveness, haste, ruthless, high expectations, forceful, aggressive",
          "past": {
            "upright": "The King of Wands in the past represents a time when natural leadership and bold vision led to entrepreneurial success and honor.",
            "reversed": "The King of Wands reversed in the past indicates a period when impulsiveness or aggressive behavior may have damaged relationships or opportunities."
          },
          "present": {
            "upright": "The King of Wands in the present brings natural leadership and visionary energy, encouraging you to take charge with honor and optimism.",
            "reversed": "The King of Wands reversed in the present suggests you may be acting impulsively or being too forceful in your approach to leadership."
          },
          "future": {
            "upright": "The King of Wands in the future promises success through visionary leadership and entrepreneurial spirit guided by honor and optimism.",
            "reversed": "The King of Wands reversed in the future warns that impulsiveness or aggressive behavior could undermine your leadership effectiveness."
          },
          "yesNo": {
            "upright": "Yes - visionary leadership and bold action strongly support success.",
            "reversed": "Probably not - impulsiveness or aggressive behavior will create obstacles."
          }
        },
        "keywords": ["leadership", "vision", "entrepreneur", "boldness"],
        "element": "Fire",
        "astrological": "Fire signs"
      },
      {
        "name": "Ace of Cups",
        "number": 1,
        "suit": "Cups",
        "meanings": {
          "upright": "Love, new relationships, compassion, creativity, spirituality, emotional fulfillment",
          "reversed": "Self-love, intuition, repressed emotions, emptiness, emotional loss, blocked creativity",
          "past": {
            "upright": "The Ace of Cups in the past represents a time of new emotional beginning, love, or spiritual awakening that brought fulfillment and joy.",
            "reversed": "The Ace of Cups reversed in the past indicates repressed emotions or blocked creativity that prevented full emotional expression and fulfillment."
          },
          "present": {
            "upright": "The Ace of Cups in the present brings new emotional opportunities, love, and creative inspiration with the potential for deep fulfillment.",
            "reversed": "The Ace of Cups reversed in the present suggests you need to focus on self-love or address blocked emotions and creativity."
          },
          "future": {
            "upright": "The Ace of Cups in the future promises new love, emotional fulfillment, or creative inspiration that will bring joy and spiritual growth.",
            "reversed": "The Ace of Cups reversed in the future indicates a need for emotional healing or self-love before new relationships or creativity can flourish."
          },
          "yesNo": {
            "upright": "Yes - love and emotional fulfillment support your endeavor.",
            "reversed": "Not yet - emotional healing or self-love work is needed first."
          }
        },
        "keywords": ["love", "emotion", "spirituality", "creativity"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "Two of Cups",
        "number": 2,
        "suit": "Cups",
        "meanings": {
          "upright": "Unified love, partnership, mutual attraction, relationships, balance, connection",
          "reversed": "Self-love, break-ups, disharmony, trust issues, imbalance, misunderstanding",
          "past": {
            "upright": "The Two of Cups in the past represents a significant partnership or relationship that brought balance and mutual fulfillment to your life.",
            "reversed": "The Two of Cups reversed in the past indicates relationship difficulties, break-ups, or trust issues that created disharmony and imbalance."
          },
          "present": {
            "upright": "The Two of Cups in the present suggests a harmonious partnership or strong connection that brings balance and mutual support to your life.",
            "reversed": "The Two of Cups reversed in the present indicates relationship challenges, trust issues, or the need to focus on self-love before engaging with others."
          },
          "future": {
            "upright": "The Two of Cups in the future promises harmonious partnerships and balanced relationships that will bring mutual fulfillment and support.",
            "reversed": "The Two of Cups reversed in the future warns of potential relationship challenges or suggests focusing on self-love and healing trust issues."
          },
          "yesNo": {
            "upright": "Yes - partnerships and balanced relationships support your endeavor.",
            "reversed": "No - relationship issues or lack of self-love will create obstacles."
          }
        },
        "keywords": ["partnership", "unity", "love", "connection"],
        "element": "Water",
        "astrological": "Cancer"
      },
      {
        "name": "Three of Cups",
        "number": 3,
        "suit": "Cups",
        "meanings": {
          "upright": "Celebration, friendship, creativity, collaborations, community, happiness, social success",
          "reversed": "Independence, alone time, hardcore partying, superficial friendships, gossip",
          "past": {
            "upright": "The Three of Cups in the past represents a time of celebration, strong friendships, and creative collaboration that brought joy and community support.",
            "reversed": "The Three of Cups reversed in the past indicates superficial friendships, excessive partying, or choosing independence over community connections."
          },
          "present": {
            "upright": "The Three of Cups in the present brings celebration, creative collaboration, and the support of friends and community in your endeavors.",
            "reversed": "The Three of Cups reversed in the present suggests you may be choosing solitude or dealing with superficial friendships and social drama."
          },
          "future": {
            "upright": "The Three of Cups in the future promises celebrations, successful collaborations, and the joy that comes from strong friendships and community support.",
            "reversed": "The Three of Cups reversed in the future indicates a need for independence or warns against superficial social connections and gossip."
          },
          "yesNo": {
            "upright": "Yes - celebration and community support strongly favor your endeavor.",
            "reversed": "Maybe - but avoid superficial connections and consider if you need more independence."
          }
        },
        "keywords": ["celebration", "friendship", "community", "collaboration"],
        "element": "Water",
        "astrological": "Cancer"
      },
      {
        "name": "Four of Cups",
        "number": 4,
        "suit": "Cups",
        "meanings": {
          "upright": "Apathy, contemplation, disconnection, boredom, missed opportunities, withdrawal",
          "reversed": "Retreat, withdrawal, checking in with yourself, self-care, new perspectives",
          "past": {
            "upright": "The Four of Cups in the past represents a time of apathy or missed opportunities due to disconnection or taking things for granted.",
            "reversed": "The Four of Cups reversed in the past indicates a period of beneficial retreat and self-reflection that led to new perspectives and self-care."
          },
          "present": {
            "upright": "The Four of Cups in the present suggests you may be feeling apathetic or disconnected, possibly missing opportunities that are right in front of you.",
            "reversed": "The Four of Cups reversed in the present indicates you're taking time for healthy retreat and self-reflection to gain new perspectives."
          },
          "future": {
            "upright": "The Four of Cups in the future warns of potential apathy or missed opportunities if you remain disconnected from your surroundings.",
            "reversed": "The Four of Cups reversed in the future promises that retreat and self-reflection will lead to renewed enthusiasm and fresh perspectives."
          },
          "yesNo": {
            "upright": "No - apathy and disconnection will cause you to miss the opportunity.",
            "reversed": "Maybe - after some self-reflection and gaining new perspectives."
          }
        },
        "keywords": ["apathy", "contemplation", "missed-opportunities", "withdrawal"],
        "element": "Water",
        "astrological": "Cancer"
      },
      {
        "name": "Five of Cups",
        "number": 5,
        "suit": "Cups",
        "meanings": {
          "upright": "Regret, failure, disappointment, pessimism, loss, grief, dwelling on the past",
          "reversed": "Personal setbacks, self-forgiveness, moving on, acceptance, learning from loss",
          "past": {
            "upright": "The Five of Cups in the past represents a time of significant loss or disappointment that may have led to prolonged grief and regret.",
            "reversed": "The Five of Cups reversed in the past indicates you learned to forgive yourself and move forward from previous losses and setbacks."
          },
          "present": {
            "upright": "The Five of Cups in the present suggests you're dealing with disappointment or loss and may be dwelling too much on what went wrong.",
            "reversed": "The Five of Cups reversed in the present indicates you're processing personal setbacks and learning to forgive yourself and move forward."
          },
          "future": {
            "upright": "The Five of Cups in the future warns of potential disappointment or loss that will require emotional processing and eventual acceptance.",
            "reversed": "The Five of Cups reversed in the future promises healing from current disappointments and the ability to move forward with acceptance."
          },
          "yesNo": {
            "upright": "No - disappointment and dwelling on loss will prevent positive outcomes.",
            "reversed": "Yes - after processing setbacks and learning to move forward."
          }
        },
        "keywords": ["loss", "regret", "disappointment", "grief"],
        "element": "Water",
        "astrological": "Scorpio"
      },
      {
        "name": "Six of Cups",
        "number": 6,
        "suit": "Cups",
        "meanings": {
          "upright": "Revisiting the past, childhood memories, innocence, joy, nostalgia, reunion",
          "reversed": "Living in the past, forgiveness, lacking playfulness, independence from the past",
          "past": {
            "upright": "The Six of Cups in the past represents a time when childhood memories or past connections brought joy and innocent happiness to your life.",
            "reversed": "The Six of Cups reversed in the past indicates you may have been stuck living in the past or struggling to maintain childlike playfulness."
          },
          "present": {
            "upright": "The Six of Cups in the present brings nostalgia and joy through reconnecting with the past, childhood memories, or old friends.",
            "reversed": "The Six of Cups reversed in the present suggests you may be too focused on the past or need to develop more independence from previous patterns."
          },
          "future": {
            "upright": "The Six of Cups in the future promises joyful reunions or the return of innocent happiness through connections with your past.",
            "reversed": "The Six of Cups reversed in the future indicates the need to break free from past patterns and develop independence from childhood influences."
          },
          "yesNo": {
            "upright": "Yes - positive connections with the past support your endeavor.",
            "reversed": "No - being stuck in the past or lack of independence will hinder progress."
          }
        },
        "keywords": ["nostalgia", "childhood", "memories", "innocence"],
        "element": "Water",
        "astrological": "Scorpio"
      },
      {
        "name": "Seven of Cups",
        "number": 7,
        "suit": "Cups",
        "meanings": {
          "upright": "Opportunities, choices, wishful thinking, illusion, fantasy, scattered energy",
          "reversed": "Alignment, personal values, overwhelmed by choices, lack of options, clarity",
          "past": {
            "upright": "The Seven of Cups in the past represents a time of many opportunities and choices that may have led to scattered energy or wishful thinking.",
            "reversed": "The Seven of Cups reversed in the past indicates you gained clarity about your values or felt overwhelmed by too many or too few choices."
          },
          "present": {
            "upright": "The Seven of Cups in the present suggests you have many opportunities and choices but may be caught up in fantasy or illusion rather than reality.",
            "reversed": "The Seven of Cups reversed in the present indicates you're gaining clarity and alignment with your personal values, cutting through illusions."
          },
          "future": {
            "upright": "The Seven of Cups in the future promises many opportunities but warns against getting lost in fantasy or scattered energy when making choices.",
            "reversed": "The Seven of Cups reversed in the future indicates you'll gain clarity and alignment that will help you make better choices based on your true values."
          },
          "yesNo": {
            "upright": "Maybe - too many options or illusions are making it difficult to see the right choice.",
            "reversed": "Yes - clarity and alignment with your values will guide you to the right decision."
          }
        },
        "keywords": ["choices", "illusion", "fantasy", "opportunities"],
        "element": "Water",
        "astrological": "Scorpio"
      },
      {
        "name": "Eight of Cups",
        "number": 8,
        "suit": "Cups",
        "meanings": {
          "upright": "Disappointment, abandonment, withdrawal, escapism, walking away, spiritual seeking",
          "reversed": "Trying one more time, indecision, aimless drifting, fear of loss, staying in bad situation",
          "past": {
            "upright": "The Eight of Cups in the past represents a time when you walked away from a disappointing situation to seek deeper meaning and spiritual fulfillment.",
            "reversed": "The Eight of Cups reversed in the past indicates you may have stayed too long in an unfulfilling situation or drifted aimlessly without clear direction."
          },
          "present": {
            "upright": "The Eight of Cups in the present suggests you're feeling disappointed and considering walking away from something to seek deeper spiritual or emotional fulfillment.",
            "reversed": "The Eight of Cups reversed in the present indicates you're trying one more time or may be afraid to leave a situation that no longer serves you."
          },
          "future": {
            "upright": "The Eight of Cups in the future indicates you'll need to walk away from something unfulfilling to find deeper meaning and spiritual growth.",
            "reversed": "The Eight of Cups reversed in the future suggests you may stay longer than you should in an unfulfilling situation due to fear or indecision."
          },
          "yesNo": {
            "upright": "No - walking away and seeking something deeper is the better path.",
            "reversed": "Maybe - but don't stay in unfulfilling situations out of fear."
          }
        },
        "keywords": ["abandonment", "withdrawal", "spiritual-seeking", "disappointment"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Nine of Cups",
        "number": 9,
        "suit": "Cups",
        "meanings": {
          "upright": "Contentment, satisfaction, gratitude, wish fulfillment, pleasure, happiness",
          "reversed": "Inner happiness, materialism, dissatisfaction, indulgence, greed, misaligned desires",
          "past": {
            "upright": "The Nine of Cups in the past represents a time of great satisfaction and contentment when your wishes were fulfilled and happiness was abundant.",
            "reversed": "The Nine of Cups reversed in the past indicates a period of materialism or misaligned desires that led to dissatisfaction despite apparent success."
          },
          "present": {
            "upright": "The Nine of Cups in the present brings contentment and satisfaction, suggesting your wishes are being fulfilled and you have reason to be grateful.",
            "reversed": "The Nine of Cups reversed in the present indicates you may be focused on material pleasures or experiencing dissatisfaction despite having much."
          },
          "future": {
            "upright": "The Nine of Cups in the future promises wish fulfillment, contentment, and satisfaction that will bring genuine happiness and pleasure.",
            "reversed": "The Nine of Cups reversed in the future warns against materialism or suggests that inner happiness needs to be cultivated regardless of external circumstances."
          },
          "yesNo": {
            "upright": "Yes - satisfaction and wish fulfillment strongly support your endeavor.",
            "reversed": "Maybe - but examine if your desires are aligned with true happiness rather than materialism."
          }
        },
        "keywords": ["satisfaction", "contentment", "gratitude", "wish-fulfillment"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Ten of Cups",
        "number": 10,
        "suit": "Cups",
        "meanings": {
          "upright": "Divine love, blissful relationships, harmony, alignment, family happiness, emotional fulfillment",
          "reversed": "Disconnection, misaligned values, struggling relationships, disharmony, broken family",
          "past": {
            "upright": "The Ten of Cups in the past represents a time of perfect harmony and emotional fulfillment in relationships and family life.",
            "reversed": "The Ten of Cups reversed in the past indicates family or relationship struggles that created disconnection and misaligned values."
          },
          "present": {
            "upright": "The Ten of Cups in the present brings harmony, emotional fulfillment, and divine love in your relationships and family connections.",
            "reversed": "The Ten of Cups reversed in the present suggests disconnection in relationships or misaligned values that are creating disharmony."
          },
          "future": {
            "upright": "The Ten of Cups in the future promises divine love, perfect harmony, and complete emotional fulfillment in your relationships and family life.",
            "reversed": "The Ten of Cups reversed in the future warns of potential relationship struggles or the need to realign values to create harmony."
          },
          "yesNo": {
            "upright": "Yes - harmony and emotional fulfillment strongly support your endeavor.",
            "reversed": "No - relationship disharmony or misaligned values will create obstacles."
          }
        },
        "keywords": ["harmony", "family", "fulfillment", "divine-love"],
        "element": "Water",
        "astrological": "Pisces"
      },
      {
        "name": "Page of Cups",
        "number": 11,
        "suit": "Cups",
        "meanings": {
          "upright": "Creative opportunities, intuitive messages, curiosity, possibility, dreamer, sensitivity",
          "reversed": "New ideas, doubting intuition, creative blocks, emotional immaturity, moodiness",
          "past": {
            "upright": "The Page of Cups in the past represents a time of creative inspiration and intuitive messages that opened up new emotional and artistic possibilities.",
            "reversed": "The Page of Cups reversed in the past indicates creative blocks or emotional immaturity that prevented you from fully embracing new opportunities."
          },
          "present": {
            "upright": "The Page of Cups in the present brings creative opportunities and intuitive messages that inspire curiosity and open up new possibilities.",
            "reversed": "The Page of Cups reversed in the present suggests you may be doubting your intuition or experiencing creative blocks that need attention."
          },
          "future": {
            "upright": "The Page of Cups in the future promises creative inspiration and intuitive guidance that will lead to new emotional and artistic discoveries.",
            "reversed": "The Page of Cups reversed in the future indicates potential creative blocks or suggests you need to trust your intuition more fully."
          },
          "yesNo": {
            "upright": "Yes - creative inspiration and intuitive guidance support your endeavor.",
            "reversed": "Maybe - but trust your intuition and work through creative blocks first."
          }
        },
        "keywords": ["creativity", "intuition", "messages", "possibility"],
        "element": "Water",
        "astrological": "Earth signs"
      },
      {
        "name": "Knight of Cups",
        "number": 12,
        "suit": "Cups",
        "meanings": {
          "upright": "Creativity, romance, charm, imagination, beauty, artistic ventures, following the heart",
          "reversed": "Overactive imagination, unrealistic, jealousy, moodiness, disappointment, frustration",
          "past": {
            "upright": "The Knight of Cups in the past represents a time of romantic pursuit or creative ventures guided by imagination and following your heart.",
            "reversed": "The Knight of Cups reversed in the past indicates disappointment in romance or creative pursuits due to unrealistic expectations or moodiness."
          },
          "present": {
            "upright": "The Knight of Cups in the present encourages you to follow your heart in romantic or creative pursuits with charm and imagination.",
            "reversed": "The Knight of Cups reversed in the present suggests your imagination may be overactive or you're experiencing jealousy and unrealistic expectations."
          },
          "future": {
            "upright": "The Knight of Cups in the future promises romantic or creative opportunities that will allow you to follow your heart and express your imagination.",
            "reversed": "The Knight of Cups reversed in the future warns of potential disappointment due to unrealistic expectations or overactive imagination."
          },
          "yesNo": {
            "upright": "Yes - following your heart and creative imagination will lead to success.",
            "reversed": "No - unrealistic expectations or moodiness will prevent positive outcomes."
          }
        },
        "keywords": ["romance", "charm", "creativity", "imagination"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "Queen of Cups",
        "number": 13,
        "suit": "Cups",
        "meanings": {
          "upright": "Compassionate, caring, emotionally stable, intuitive, in flow, psychic abilities",
          "reversed": "Inner feelings, self-care, self-love, co-dependency, giving too much, martyrdom",
          "past": {
            "upright": "The Queen of Cups in the past represents a time when your compassion and emotional stability provided caring support to others while maintaining inner flow.",
            "reversed": "The Queen of Cups reversed in the past indicates you may have given too much to others at your own expense or struggled with co-dependency."
          },
          "present": {
            "upright": "The Queen of Cups in the present brings compassionate wisdom and emotional stability, encouraging you to trust your intuitive and psychic abilities.",
            "reversed": "The Queen of Cups reversed in the present suggests you need to focus on self-care and avoid giving too much to others at your own expense."
          },
          "future": {
            "upright": "The Queen of Cups in the future promises emotional mastery and the ability to provide compassionate support while maintaining your own emotional stability.",
            "reversed": "The Queen of Cups reversed in the future indicates a need to address co-dependency patterns and focus more on self-love and care."
          },
          "yesNo": {
            "upright": "Yes - compassion and emotional wisdom strongly support your endeavor.",
            "reversed": "Maybe - but focus on self-care and avoid giving too much to others."
          }
        },
        "keywords": ["compassion", "intuition", "emotional-stability", "caring"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "King of Cups",
        "number": 14,
        "suit": "Cups",
        "meanings": {
          "upright": "Emotional balance, compassionate leader, diplomacy, wisdom, calm, emotional maturity",
          "reversed": "Self-compassion, inner feelings, moodiness, emotional manipulation, lacking emotional control",
          "past": {
            "upright": "The King of Cups in the past represents a time when emotional maturity and balanced leadership helped you navigate challenges with wisdom and diplomacy.",
            "reversed": "The King of Cups reversed in the past indicates emotional instability or manipulation that may have damaged relationships or leadership effectiveness."
          },
          "present": {
            "upright": "The King of Cups in the present brings emotional balance and wise leadership, encouraging you to approach situations with compassion and diplomatic skill.",
            "reversed": "The King of Cups reversed in the present suggests you may be struggling with emotional control or need to develop more self-compassion."
          },
          "future": {
            "upright": "The King of Cups in the future promises emotional mastery and the ability to lead with wisdom, compassion, and diplomatic balance.",
            "reversed": "The King of Cups reversed in the future warns of potential emotional instability or suggests you need to work on self-compassion and emotional control."
          },
          "yesNo": {
            "upright": "Yes - emotional wisdom and balanced leadership strongly support success.",
            "reversed": "Maybe - but work on emotional stability and avoid manipulation."
          }
        },
        "keywords": ["emotional-balance", "compassion", "wisdom", "diplomacy"],
        "element": "Water",
        "astrological": "Water signs"
      },
      {
        "name": "Ace of Pentacles",
        "number": 1,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Manifestation, new financial opportunity, material abundance, prosperity, new job, solid foundation",
          "reversed": "Lost opportunity, lack of planning, bad investment, scarcity mindset, poor foundation",
          "past": {
            "upright": "The Ace of Pentacles in the past represents a time when new financial opportunities or material foundations were established that continue to benefit you.",
            "reversed": "The Ace of Pentacles reversed in the past indicates missed financial opportunities or poor investments that created challenges you may still be addressing."
          },
          "present": {
            "upright": "The Ace of Pentacles in the present brings new opportunities for material prosperity and the chance to build solid foundations for future success.",
            "reversed": "The Ace of Pentacles reversed in the present suggests missed opportunities or the need to reassess your approach to material and financial matters."
          },
          "future": {
            "upright": "The Ace of Pentacles in the future promises new financial opportunities and the potential for material abundance through solid planning and foundation-building.",
            "reversed": "The Ace of Pentacles reversed in the future warns of potential missed opportunities or suggests you need better planning to achieve material success."
          },
          "yesNo": {
            "upright": "Yes - new opportunities and solid foundations support your material success.",
            "reversed": "Not yet - better planning and preparation are needed before proceeding."
          }
        },
        "keywords": ["manifestation", "opportunity", "prosperity", "foundation"],
        "element": "Earth",
        "astrological": "Earth signs"
      },
      {
        "name": "Two of Pentacles",
        "number": 2,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Multiple priorities, time management, prioritization, adaptability, juggling resources",
          "reversed": "Overwhelmed, lack of balance, poor time management, overcommitted, scattered energy",
          "past": {
            "upright": "The Two of Pentacles in the past represents a time when you successfully managed multiple priorities and adapted to changing circumstances with skill.",
            "reversed": "The Two of Pentacles reversed in the past indicates a period of being overwhelmed or struggling with poor time management and scattered priorities."
          },
          "present": {
            "upright": "The Two of Pentacles in the present suggests you're managing multiple priorities and need to stay adaptable while juggling various responsibilities.",
            "reversed": "The Two of Pentacles reversed in the present indicates you may be overwhelmed or struggling to balance multiple commitments effectively."
          },
          "future": {
            "upright": "The Two of Pentacles in the future promises successful management of multiple priorities through adaptability and good time management skills.",
            "reversed": "The Two of Pentacles reversed in the future warns of potential overwhelm or suggests you need to improve your time management and priorities."
          },
          "yesNo": {
            "upright": "Yes - if you can manage priorities and stay adaptable.",
            "reversed": "No - poor balance and overwhelm will prevent success."
          }
        },
        "keywords": ["balance", "priorities", "adaptation", "juggling"],
        "element": "Earth",
        "astrological": "Capricorn"
      },
      {
        "name": "Three of Pentacles",
        "number": 3,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Collaboration, teamwork, skill-building, learning, mentorship, craftsmanship",
          "reversed": "Lack of teamwork, poor collaboration, learning difficulties, lack of skill, disharmony",
          "past": {
            "upright": "The Three of Pentacles in the past represents successful collaboration and skill-building that established your expertise and professional foundation.",
            "reversed": "The Three of Pentacles reversed in the past indicates difficulties with teamwork or learning that may have hindered your professional development."
          },
          "present": {
            "upright": "The Three of Pentacles in the present encourages collaboration and skill-building, suggesting that working with others will enhance your success.",
            "reversed": "The Three of Pentacles reversed in the present indicates poor collaboration or suggests you need to work on developing your skills independently."
          },
          "future": {
            "upright": "The Three of Pentacles in the future promises successful collaboration and continued learning that will advance your skills and professional standing.",
            "reversed": "The Three of Pentacles reversed in the future warns of potential teamwork difficulties or suggests you need to focus more on skill development."
          },
          "yesNo": {
            "upright": "Yes - collaboration and skill-building strongly support your success.",
            "reversed": "Maybe - but improve teamwork skills and focus on learning."
          }
        },
        "keywords": ["collaboration", "skill", "teamwork", "craftsmanship"],
        "element": "Earth",
        "astrological": "Capricorn"
      },
      {
        "name": "Four of Pentacles",
        "number": 4,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Saving money, security, conservatism, scarcity, control, possessiveness",
          "reversed": "Overspending, greed, self-protection, generosity, financial insecurity",
          "past": {
            "upright": "The Four of Pentacles in the past represents a time when financial security and conservation helped you build stability, though possibly at the cost of generosity.",
            "reversed": "The Four of Pentacles reversed in the past indicates overspending or financial insecurity that may have created challenges or required protective measures."
          },
          "present": {
            "upright": "The Four of Pentacles in the present suggests you're focused on financial security and may be holding too tightly to resources out of fear of loss.",
            "reversed": "The Four of Pentacles reversed in the present indicates either overspending and greed, or healthy generosity and financial confidence."
          },
          "future": {
            "upright": "The Four of Pentacles in the future promises financial security but warns against becoming too possessive or miserly with your resources.",
            "reversed": "The Four of Pentacles reversed in the future suggests either financial challenges due to overspending, or healthy generosity and confidence with money."
          },
          "yesNo": {
            "upright": "Yes - but only through careful conservation and security-focused planning.",
            "reversed": "Maybe - but examine your relationship with money and avoid extremes."
          }
        },
        "keywords": ["security", "control", "possessiveness", "conservation"],
        "element": "Earth",
        "astrological": "Capricorn"
      },
      {
        "name": "Five of Pentacles",
        "number": 5,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Financial loss, poverty, lack mindset, isolation, insecurity, hardship",
          "reversed": "Recovery, charity, improvement, spiritual poverty, inner resources",
          "past": {
            "upright": "The Five of Pentacles in the past represents a time of financial hardship or feeling left out in the cold that tested your resilience and resourcefulness.",
            "reversed": "The Five of Pentacles reversed in the past indicates recovery from financial difficulties or learning to rely on inner resources and spiritual wealth."
          },
          "present": {
            "upright": "The Five of Pentacles in the present suggests you may be experiencing financial difficulties or feeling isolated and unsupported in your struggles.",
            "reversed": "The Five of Pentacles reversed in the present indicates recovery from hardship or suggests focusing on spiritual rather than just material wealth."
          },
          "future": {
            "upright": "The Five of Pentacles in the future warns of potential financial difficulties or periods of hardship that will require seeking support and maintaining faith.",
            "reversed": "The Five of Pentacles reversed in the future promises recovery from current difficulties and finding wealth in spiritual or inner resources."
          },
          "yesNo": {
            "upright": "No - financial hardship and lack of support will prevent success.",
            "reversed": "Yes - recovery and inner resources will lead to improvement."
          }
        },
        "keywords": ["hardship", "poverty", "insecurity", "isolation"],
        "element": "Earth",
        "astrological": "Taurus"
      },
      {
        "name": "Six of Pentacles",
        "number": 6,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Generosity, charity, giving, receiving, sharing wealth, community support",
          "reversed": "Self-care, unpaid debts, one-sided charity, strings attached, power imbalance",
          "past": {
            "upright": "The Six of Pentacles in the past represents a time when generosity and community support created positive cycles of giving and receiving.",
            "reversed": "The Six of Pentacles reversed in the past indicates imbalanced giving or receiving, unpaid debts, or charity that came with unwelcome strings attached."
          },
          "present": {
            "upright": "The Six of Pentacles in the present encourages balanced generosity and suggests that giving and receiving support will create positive outcomes.",
            "reversed": "The Six of Pentacles reversed in the present indicates imbalanced exchanges or suggests you need to focus on self-care rather than giving to others."
          },
          "future": {
            "upright": "The Six of Pentacles in the future promises opportunities for generous giving and receiving that will create positive community connections and support.",
            "reversed": "The Six of Pentacles reversed in the future warns of imbalanced giving or suggests you'll need to address unpaid debts or one-sided relationships."
          },
          "yesNo": {
            "upright": "Yes - generosity and community support will create positive outcomes.",
            "reversed": "Maybe - but ensure balance and avoid one-sided giving or receiving."
          }
        },
        "keywords": ["generosity", "charity", "sharing", "community"],
        "element": "Earth",
        "astrological": "Taurus"
      },
      {
        "name": "Seven of Pentacles",
        "number": 7,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Long-term view, sustainable results, perseverance, investment, patience, hard work",
          "reversed": "Lack of long-term vision, limited success, impatience, wanting quick results",
          "past": {
            "upright": "The Seven of Pentacles in the past represents a time when your patience and long-term thinking led to sustainable results and worthwhile investments.",
            "reversed": "The Seven of Pentacles reversed in the past indicates impatience or lack of long-term vision that may have limited your success or growth."
          },
          "present": {
            "upright": "The Seven of Pentacles in the present suggests you're at a point of assessment, considering long-term investments and the sustainability of your efforts.",
            "reversed": "The Seven of Pentacles reversed in the present indicates impatience with slow progress or a need to develop better long-term planning and vision."
          },
          "future": {
            "upright": "The Seven of Pentacles in the future promises that patience and long-term thinking will lead to sustainable success and worthwhile returns on your investments.",
            "reversed": "The Seven of Pentacles reversed in the future warns that impatience or short-term thinking could limit your potential for lasting success."
          },
          "yesNo": {
            "upright": "Yes - but it will require patience and long-term commitment.",
            "reversed": "Maybe - but develop better long-term vision and avoid seeking quick results."
          }
        },
        "keywords": ["patience", "investment", "perseverance", "long-term-view"],
        "element": "Earth",
        "astrological": "Taurus"
      },
      {
        "name": "Eight of Pentacles",
        "number": 8,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Apprenticeship, repetitive tasks, mastery, skill development, dedication, craftsmanship",
          "reversed": "Lack of focus, perfectionism, misdirected activity, lack of ambition, shortcuts",
          "past": {
            "upright": "The Eight of Pentacles in the past represents a time of dedicated learning and skill development that built the expertise you possess today.",
            "reversed": "The Eight of Pentacles reversed in the past indicates a period of unfocused effort or perfectionism that may have hindered your skill development."
          },
          "present": {
            "upright": "The Eight of Pentacles in the present encourages dedication to skill development and mastery through focused practice and attention to detail.",
            "reversed": "The Eight of Pentacles reversed in the present suggests you may be lacking focus or being perfectionist in ways that hinder rather than help your progress."
          },
          "future": {
            "upright": "The Eight of Pentacles in the future promises that dedicated practice and skill development will lead to mastery and professional recognition.",
            "reversed": "The Eight of Pentacles reversed in the future warns that lack of focus or taking shortcuts could prevent you from achieving true mastery."
          },
          "yesNo": {
            "upright": "Yes - dedication and skill development will lead to success.",
            "reversed": "Maybe - but focus your efforts and avoid perfectionism or shortcuts."
          }
        },
        "keywords": ["mastery", "skill", "dedication", "craftsmanship"],
        "element": "Earth",
        "astrological": "Virgo"
      },
      {
        "name": "Nine of Pentacles",
        "number": 9,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Abundance, luxury, self-reliance, financial independence, prosperity, refinement",
          "reversed": "Self-worth, over-investment in others, hustling, self-reliance challenges",
          "past": {
            "upright": "The Nine of Pentacles in the past represents a time when your hard work and self-reliance led to financial independence and luxurious abundance.",
            "reversed": "The Nine of Pentacles reversed in the past indicates challenges with self-worth or over-investing in others at the expense of your own prosperity."
          },
          "present": {
            "upright": "The Nine of Pentacles in the present brings financial independence and the ability to enjoy the fruits of your labor with refined taste and abundance.",
            "reversed": "The Nine of Pentacles reversed in the present suggests you may be struggling with self-worth or need to focus more on your own financial independence."
          },
          "future": {
            "upright": "The Nine of Pentacles in the future promises financial independence and abundance that will allow you to enjoy luxury and refinement.",
            "reversed": "The Nine of Pentacles reversed in the future indicates a need to work on self-worth and avoid over-investing in others at your own expense."
          },
          "yesNo": {
            "upright": "Yes - abundance and financial independence strongly support your endeavor.",
            "reversed": "Maybe - but work on self-worth and focus on your own prosperity first."
          }
        },
        "keywords": ["abundance", "independence", "luxury", "self-reliance"],
        "element": "Earth",
        "astrological": "Virgo"
      },
      {
        "name": "Ten of Pentacles",
        "number": 10,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Wealth, financial security, family, long-term success, contribution, legacy",
          "reversed": "The dark side of wealth, financial failure, lack of long-term vision, family conflicts",
          "past": {
            "upright": "The Ten of Pentacles in the past represents a time when long-term success and family wealth provided security and the foundation for lasting legacy.",
            "reversed": "The Ten of Pentacles reversed in the past indicates family financial conflicts or the negative aspects of wealth that created problems rather than security."
          },
          "present": {
            "upright": "The Ten of Pentacles in the present brings wealth, family security, and the opportunity to build a lasting legacy for future generations.",
            "reversed": "The Ten of Pentacles reversed in the present suggests family financial conflicts or warns about the potentially corrupting influence of wealth."
          },
          "future": {
            "upright": "The Ten of Pentacles in the future promises long-term financial success and the ability to create a lasting legacy of wealth and security for your family.",
            "reversed": "The Ten of Pentacles reversed in the future warns of potential financial failure or family conflicts that could undermine long-term security."
          },
          "yesNo": {
            "upright": "Yes - long-term success and family support strongly favor your endeavor.",
            "reversed": "No - family conflicts or financial issues will prevent lasting success."
          }
        },
        "keywords": ["wealth", "legacy", "family", "long-term-success"],
        "element": "Earth",
        "astrological": "Virgo"
      },
      {
        "name": "Page of Pentacles",
        "number": 11,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Learning, studying, new opportunities, ambition, desire to learn, manifestation",
          "reversed": "Lack of progress, procrastination, learning difficulties, lack of ambition",
          "past": {
            "upright": "The Page of Pentacles in the past represents a time of learning and studying that opened up new opportunities and sparked your ambition.",
            "reversed": "The Page of Pentacles reversed in the past indicates procrastination or learning difficulties that may have delayed your progress and development."
          },
          "present": {
            "upright": "The Page of Pentacles in the present brings opportunities for learning and manifestation, encouraging ambition and the pursuit of new knowledge.",
            "reversed": "The Page of Pentacles reversed in the present suggests you may be procrastinating or struggling with lack of progress in your learning or ambitions."
          },
          "future": {
            "upright": "The Page of Pentacles in the future promises new learning opportunities and the manifestation of ambitious goals through dedicated study and effort.",
            "reversed": "The Page of Pentacles reversed in the future warns of potential procrastination or learning difficulties that could delay your progress."
          },
          "yesNo": {
            "upright": "Yes - learning and ambition will lead to new opportunities.",
            "reversed": "Not yet - procrastination or lack of progress need to be addressed first."
          }
        },
        "keywords": ["learning", "opportunity", "ambition", "manifestation"],
        "element": "Earth",
        "astrological": "Earth signs"
      },
      {
        "name": "Knight of Pentacles",
        "number": 12,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Hard work, productivity, routine, conservatism, stubbornness, reliability",
          "reversed": "Self-discipline, boredom, feeling stuck, perfectionism, frustration",
          "past": {
            "upright": "The Knight of Pentacles in the past represents a time when hard work, reliability, and steady progress helped you build solid foundations.",
            "reversed": "The Knight of Pentacles reversed in the past indicates a period of feeling stuck or frustrated by slow progress despite hard work."
          },
          "present": {
            "upright": "The Knight of Pentacles in the present encourages steady, reliable work and productivity, even if progress seems slow but sure.",
            "reversed": "The Knight of Pentacles reversed in the present suggests you may be feeling stuck in routine or frustrated by lack of excitement in your work."
          },
          "future": {
            "upright": "The Knight of Pentacles in the future promises that steady, reliable work and conservative approach will lead to solid, lasting success.",
            "reversed": "The Knight of Pentacles reversed in the future warns of potential boredom or feeling stuck if you don't find ways to add variety to your routine."
          },
          "yesNo": {
            "upright": "Yes - through steady, reliable work and patience.",
            "reversed": "Maybe - but find ways to break out of routine and avoid perfectionism."
          }
        },
        "keywords": ["hard-work", "reliability", "routine", "productivity"],
        "element": "Earth",
        "astrological": "Earth signs"
      },
      {
        "name": "Queen of Pentacles",
        "number": 13,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Nurturing, practical, providing financially, a working parent, resourcefulness",
          "reversed": "Financial independence, self-care, work-home conflict, smothering, jealousy",
          "past": {
            "upright": "The Queen of Pentacles in the past represents a time when nurturing and practical resourcefulness helped you provide for others while maintaining financial stability.",
            "reversed": "The Queen of Pentacles reversed in the past indicates struggles with work-home balance or smothering behavior that may have created conflicts in relationships."
          },
          "present": {
            "upright": "The Queen of Pentacles in the present brings nurturing energy and practical wisdom, encouraging you to provide for others while maintaining your own stability.",
            "reversed": "The Queen of Pentacles reversed in the present suggests you need to focus on financial independence and self-care rather than constantly providing for others."
          },
          "future": {
            "upright": "The Queen of Pentacles in the future promises success through nurturing leadership and practical resourcefulness that benefits both yourself and others.",
            "reversed": "The Queen of Pentacles reversed in the future indicates a need to address work-home conflicts and focus more on your own financial independence."
          },
          "yesNo": {
            "upright": "Yes - nurturing and practical resourcefulness strongly support your endeavor.",
            "reversed": "Maybe - but focus on self-care and financial independence first."
          }
        },
        "keywords": ["nurturing", "practical", "resourceful", "providing"],
        "element": "Earth",
        "astrological": "Earth signs"
      },
      {
        "name": "King of Pentacles",
        "number": 14,
        "suit": "Pentacles",
        "meanings": {
          "upright": "Financial success, business acumen, security, leadership, generosity, abundance",
          "reversed": "Financially inept, obsessed with wealth, stubborn, greed, materialistic, poor judgment",
          "past": {
            "upright": "The King of Pentacles in the past represents a time when business acumen and generous leadership led to financial success and security for yourself and others.",
            "reversed": "The King of Pentacles reversed in the past indicates poor financial judgment or obsession with wealth that may have damaged relationships or opportunities."
          },
          "present": {
            "upright": "The King of Pentacles in the present brings financial success and business leadership, encouraging generous use of your abundance to help others.",
            "reversed": "The King of Pentacles reversed in the present suggests you may be too focused on material wealth or making poor financial decisions due to greed."
          },
          "future": {
            "upright": "The King of Pentacles in the future promises financial mastery and the ability to lead others to prosperity through wise business decisions and generous spirit.",
            "reversed": "The King of Pentacles reversed in the future warns that greed or poor financial judgment could undermine your success and relationships."
          },
          "yesNo": {
            "upright": "Yes - financial wisdom and generous leadership strongly support success.",
            "reversed": "No - greed or poor financial judgment will prevent positive outcomes."
          }
        },
        "keywords": ["financial-success", "business-acumen", "leadership", "abundance"],
        "element": "Earth",
        "astrological": "Earth signs"

      }]
  }
];

export default tarotMeanings;