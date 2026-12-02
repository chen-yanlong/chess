import type { MoveNode } from '../../src/openings/types';

/**
 * Queen's Gambit repertoire for White.
 * Popularity numbers are approximate shares among Black's replies at each branch,
 * based on common master/online practice. They are meant as a guide, not exact statistics.
 */

// ---------- Queen's Gambit Declined (2...e6) ----------

const tartakower: MoveNode = {
  san: 'b6', name: 'QGD: Tartakower Defense', pop: 50,
  text: "The Tartakower: Black prepares ...Bb7 to put pressure on the long diagonal and fight for e4. It's one of the most respected defenses at the top level.",
  children: [{
    san: 'Be2',
    text: 'Simple development. The bishop is modest on e2 but safe, and White gets ready to castle.',
    alts: { Bd3: 'Bd3 is also played, but after ...dxc4 White loses a tempo. Be2 keeps things solid.' },
    children: [{
      san: 'Bb7',
      text: 'Black develops the bishop to the long diagonal as planned.',
      children: [{
        san: 'Bxf6',
        text: "White gives up the bishop pair to remove the f6 knight. This releases the tension: Black's bishop on f6 will be staring at White's solid d4 pawn.",
        children: [{
          san: 'Bxf6',
          text: 'Black recaptures with the bishop and now has the two bishops.',
          children: [{
            san: 'cxd5',
            text: "Exchange on d5 to fix Black's pawn structure.",
            children: [{
              san: 'exd5',
              text: 'Black recaptures with the pawn (taking with the bishop would allow Nxd5 exchanges).',
              children: [{
                san: 'b4',
                text: "A key idea: White gains queenside space and prepares b5 to attack c7/c6. If Black answers ...c5, White trades on c5 and leaves Black with 'hanging pawns' on c5 and d5 to attack. Well done: you've learned the Tartakower main line!",
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const lasker: MoveNode = {
  san: 'Ne4', name: 'QGD: Lasker Defense', pop: 30,
  text: 'The Lasker Defense: Black frees their position by trading pieces. ...Ne4 offers to swap a pair of minor pieces and relieves the pin on f6.',
  children: [{
    san: 'Bxe7',
    text: 'Trade bishops. There is no reason to retreat now that the knight has left f6.',
    children: [{
      san: 'Qxe7',
      text: 'Black recaptures with the queen.',
      children: [{
        san: 'cxd5',
        text: "Exchange on d5 first. Black can't recapture with the pawn without dropping e4, so they'll trade knights.",
        children: [{
          san: 'Nxc3',
          text: 'Black trades knights.',
          children: [{
            san: 'bxc3',
            text: 'Recapture towards the center. The c3 pawn supports d4, and the half-open b-file is useful for the rooks.',
            children: [{
              san: 'exd5',
              text: 'Black recaptures, opening the c8 bishop.',
              children: [{
                san: 'Qb3',
                text: "The queen hits b7 and d5. Black must spend time defending, which slows their development.",
                children: [{
                  san: 'Rd8',
                  text: 'Black defends d5 with the rook.',
                  children: [{
                    san: 'c4',
                    text: 'The pawn break: White challenges d5 and opens lines for the f1 bishop.',
                    children: [{
                      san: 'dxc4',
                      text: 'Black takes, leaving the center.',
                      children: [{
                        san: 'Bxc4',
                        text: "White recaptures with an active bishop aiming at f7, a strong center pawn on d4 and easy play. You've learned the Lasker Defense!",
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const orthodox: MoveNode = {
  san: 'Nbd7', name: 'QGD: Orthodox Defense', pop: 35,
  text: 'The Orthodox Defense: Black keeps everything solid and develops the knight to d7, ready for ...c6 and ...dxc4.',
  children: [{
    san: 'Rc1',
    text: "The rook goes to the c-file, where it will be useful once Black plays ...c6 and the file opens. This is the 'battle for a tempo': White waits for ...dxc4 before moving the f1 bishop.",
    children: [{
      san: 'c6',
      text: 'Black solidifies d5.',
      children: [{
        san: 'Bd3',
        text: 'Now White develops the bishop, knowing Black will probably take on c4.',
        children: [{
          san: 'dxc4',
          text: 'Black gives up the center to free their position.',
          children: [{
            san: 'Bxc4',
            text: "Recapture. The bishop moved twice, but Black's ...dxc4 also cost a tempo.",
            children: [{
              san: 'Nd5',
              text: "Capablanca's freeing maneuver: Black offers trades to relieve the cramped position.",
              children: [{
                san: 'Bxe7',
                text: 'Trade the dark-squared bishops.',
                children: [{
                  san: 'Qxe7',
                  text: 'Black recaptures.',
                  children: [{
                    san: 'O-O',
                    text: 'Castle and get the king safe before the position opens.',
                    children: [{
                      san: 'Nxc3',
                      text: 'Black trades knights.',
                      children: [{
                        san: 'Rxc3',
                        text: 'The rook recaptures and stays active on the third rank.',
                        children: [{
                          san: 'e5',
                          text: 'The thematic central break. Black finally frees the c8 bishop.',
                          children: [{
                            san: 'Bb3',
                            text: "Keep the bishop on the strong a2–g8 diagonal. White has more active pieces. You've learned the Orthodox Defense!",
                          }],
                        }],
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const qgdBe7Main: MoveNode = {
  san: 'Be7', pop: 65,
  text: 'Black breaks the pin by developing the bishop. Now the f6 knight is defended.',
  children: [{
    san: 'e3',
    text: "Open the way for the f1 bishop and support d4. Normal, solid development.",
    children: [{
      san: 'O-O',
      text: 'Black castles.',
      children: [{
        san: 'Nf3',
        text: 'Develop the last minor piece towards the center. Now Black has to choose a setup.',
        children: [
          {
            san: 'h6', pop: 55,
            text: 'Black asks the bishop a question: keep the pin or trade?',
            children: [{
              san: 'Bh4',
              text: 'Keep the pin. The bishop stays on the h4–d8 diagonal.',
              alts: { Bxf6: 'Trading here is playable but gives Black the bishop pair for free. Keep the pin.' },
              children: [tartakower, lasker],
            }],
          },
          orthodox,
        ],
      }],
    }],
  }],
};

const cambridgeSprings: MoveNode = {
  san: 'Nbd7', pop: 25,
  text: "Black develops the knight to d7 and sets a famous trap. If White plays 5.cxd5 exd5 6.Nxd5??, then 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 and Black wins a piece. This is the Elephant Trap.",
  children: [{
    san: 'e3',
    text: "Calm development. Remember the Elephant Trap: the f6 knight isn't really pinned, because Black has ...Bb4+ ideas.",
    alts: { cxd5: "cxd5 is fine too, as long as you don't follow up with Nxd5??. This course plays e3." },
    children: [{
      san: 'c6',
      text: 'Black supports d5 and opens the d8–a5 diagonal for the queen.',
      children: [{
        san: 'Nf3',
        text: 'Develop. Black can now enter the Cambridge Springs.',
        children: [{
          san: 'Qa5', name: 'QGD: Cambridge Springs',
          text: 'The Cambridge Springs Defense: the queen pins the c3 knight and eyes the g5 bishop. Black threatens ...Ne4 or ...dxc4 to win material.',
          children: [{
            san: 'Nd2',
            text: 'The key defense. The knight protects c4 and stops ...Ne4. It also frees the f3 square so g5 is no longer loose.',
            mistakes: { Bd3: "Careless: ...Ne4 and ...dxc4 create problems along the pinned c3 knight and the loose g5 bishop." },
            children: [{
              san: 'Bb4',
              text: 'Black adds a second attacker to the pinned c3 knight.',
              children: [{
                san: 'Qc2',
                text: 'Defend c3 a second time and unpin.',
                children: [{
                  san: 'O-O',
                  text: 'Black castles.',
                  children: [{
                    san: 'Be2',
                    text: "Finish development and castle next. White's position is solid. You've learned the Cambridge Springs!",
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const qgdAlatortsev: MoveNode = {
  san: 'Be7', name: 'QGD: Alatortsev Variation', pop: 15,
  text: 'A modern move order: Black develops the bishop first to avoid some White setups (like an early exchange on d5).',
  children: [{
    san: 'Nf3',
    text: 'Develop the knight.',
    children: [{
      san: 'Nf6',
      text: 'Black develops the knight.',
      children: [{
        san: 'Bf4',
        text: "The bishop goes to f4 instead of g5. It controls the important e5 and c7 squares and stays outside the pawn chain.",
        alts: { Bg5: 'Bg5 transposes to the classical lines. Bf4 is the modern main line.' },
        children: [{
          san: 'O-O',
          text: 'Black castles.',
          children: [{
            san: 'e3',
            text: 'Support d4 and open the f1 bishop.',
            children: [{
              san: 'c5',
              text: 'Black strikes at the center immediately.',
              children: [{
                san: 'dxc5',
                text: "Take on c5. Black will lose a tempo recapturing with the bishop (it already went to e7).",
                children: [{
                  san: 'Bxc5',
                  text: 'Black recaptures.',
                  children: [{
                    san: 'a3',
                    text: 'Take the b4 square away from the bishop and knight, and prepare b4 to gain space.',
                    children: [{
                      san: 'Nc6',
                      text: 'Black develops.',
                      children: [{
                        san: 'Qc2',
                        text: "Connect the rooks and prepare Rd1, adding pressure to d5. You've learned the Bf4 line!",
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const semiSlavFromQgd: MoveNode = {
  san: 'c6', name: 'Semi-Slav (Triangle)', pop: 15,
  text: "The 'Triangle' setup (pawns on c6, d5 and e6). Black heads for the Semi-Slav, an extremely solid structure.",
  children: [{
    san: 'Nf3',
    text: 'Develop. (4.e4!? is the sharp Marshall Gambit, for another day.)',
    children: [{
      san: 'Nf6',
      text: 'Black develops. We have a Semi-Slav.',
      children: [{
        san: 'e3',
        text: 'The calm approach: support d4 and open the bishop.',
        children: [{
          san: 'Nbd7',
          text: 'Black develops and prepares ...dxc4 followed by ...b5 or ...e5.',
          children: [{
            san: 'Qc2',
            text: "The Anti-Meran: the queen controls e4 so Black's ...e5 break is harder, and it avoids the sharp Meran lines.",
            children: [{
              san: 'Bd6',
              text: 'Black aims the bishop at the kingside and supports ...e5.',
              children: [{
                san: 'Bd3',
                text: 'Develop the bishop. White and Black are both aiming for the e4/e5 break.',
                children: [{
                  san: 'O-O',
                  text: 'Black castles.',
                  children: [{
                    san: 'O-O',
                    text: 'White castles too.',
                    children: [{
                      san: 'dxc4',
                      text: 'Black takes on c4 to prepare ...e5.',
                      children: [{
                        san: 'Bxc4',
                        text: "Recapture. White will answer ...e5 with a central fight, and has easy development. You've learned the Semi-Slav Anti-Meran!",
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const qgd: MoveNode = {
  san: 'e6', name: "Queen's Gambit Declined", pop: 45,
  text: "The Queen's Gambit Declined: Black declines the pawn and supports d5 with e6. It's rock solid. The downside is that the c8 bishop is shut in behind the e6 pawn.",
  children: [{
    san: 'Nc3',
    text: 'Develop the knight and add a third attacker on d5. White is building pressure on the center.',
    alts: { Nf3: 'Nf3 is just as good and often transposes. This course plays Nc3.' },
    children: [
      {
        san: 'Nf6', pop: 70,
        text: 'The most natural move: Black develops and defends d5 again.',
        children: [{
          san: 'Bg5',
          text: "The classical move: pin the f6 knight against the queen. The knight is one of d5's defenders, so the pin increases the pressure on the center.",
          alts: { Nf3: 'Nf3 is fine. This course plays the classical Bg5 right away.', cxd5: 'The Exchange Variation (cxd5) is a good plan too, for a later course.' },
          children: [qgdBe7Main, cambridgeSprings],
        }],
      },
      qgdAlatortsev,
      semiSlavFromQgd,
    ],
  }],
};

// ---------- Slav Defense (2...c6) ----------

const slavMain: MoveNode = {
  san: 'dxc4', name: 'Slav: Main Line', pop: 45,
  text: "Black grabs the c4 pawn now that the c8 bishop is still free, and will try to hold it with ...b5.",
  children: [{
    san: 'a4',
    text: "Very important: a4 prevents ...b5, so Black can't keep the pawn. White will win it back easily.",
    mistakes: { e3: "Allows 5...b5! and Black holds on to the extra pawn." },
    alts: { e4: 'e4 is a sharp gambit line. This course plays the main line a4.' },
    children: [{
      san: 'Bf5',
      text: "Black develops the light-squared bishop outside the pawn chain before playing ...e6. This is the Slav's main idea.",
      children: [{
        san: 'e3',
        text: 'Open the bishop to recapture on c4.',
        children: [{
          san: 'e6',
          text: 'Black supports the center and opens the f8 bishop.',
          children: [{
            san: 'Bxc4',
            text: 'White wins back the pawn, and material is equal.',
            children: [{
              san: 'Bb4',
              text: 'Black pins the c3 knight to stop e4.',
              children: [{
                san: 'O-O',
                text: 'Castle. The pin is not dangerous with the king safe.',
                children: [{
                  san: 'O-O',
                  text: 'Black castles.',
                  children: [{
                    san: 'Qe2',
                    text: 'Prepare e4. The queen supports the push and connects the rooks.',
                    children: [{
                      san: 'Nbd7',
                      text: 'Black develops the last minor piece.',
                      children: [{
                        san: 'e4',
                        text: "White achieves the central break, gaining space and hitting the f5 bishop. You've learned the Slav Main Line!",
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const slavSemi: MoveNode = {
  san: 'e6', name: 'Semi-Slav', pop: 35,
  text: 'The Semi-Slav: Black combines ...c6 and ...e6. Very solid, with ideas of ...dxc4 and ...b5.',
  children: [{
    san: 'e3',
    text: 'Calm development: support d4 and prepare Bd3.',
    children: [{
      san: 'Nbd7',
      text: 'Black develops.',
      children: [{
        san: 'Qc2',
        text: "The Anti-Meran: control e4 and avoid the sharp Meran lines.",
        children: [{
          san: 'Bd6',
          text: 'Black supports ...e5.',
          children: [{
            san: 'Bd3',
            text: 'Develop the bishop.',
            children: [{
              san: 'O-O',
              text: 'Black castles.',
              children: [{
                san: 'O-O',
                text: 'White castles.',
                children: [{
                  san: 'dxc4',
                  text: 'Black takes to prepare ...e5.',
                  children: [{
                    san: 'Bxc4',
                    text: "Recapture with comfortable development. You've learned the Semi-Slav!",
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const slavChebanenko: MoveNode = {
  san: 'a6', name: 'Slav: Chebanenko', pop: 20,
  text: 'The Chebanenko: Black prepares ...b5 to gain queenside space or grab the c4 pawn.',
  children: [{
    san: 'e3',
    text: "Solid. If Black takes on c4, the f1 bishop recaptures at once.",
    children: [{
      san: 'b5',
      text: 'Black gains space on the queenside.',
      children: [{
        san: 'b3',
        text: "Support c4 so that ...bxc4 or ...dxc4 can be met by recapturing with a pawn. White's center stays strong.",
        alts: { c5: 'c5 is a serious option, but it locks the queenside. This course keeps the tension with b3.' },
        children: [{
          san: 'Bg4',
          text: 'Black develops the bishop and pins the f3 knight.',
          children: [{
            san: 'h3',
            text: 'Ask the bishop right away.',
            children: [{
              san: 'Bxf3',
              text: 'Black gives up the bishop pair.',
              children: [{
                san: 'Qxf3',
                text: "Recapture with the queen. White has the two bishops and pressure on the long diagonal. You've learned the Chebanenko!",
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const slav: MoveNode = {
  san: 'c6', name: 'Slav Defense', pop: 30,
  text: "The Slav Defense: Black supports d5 with the c-pawn, which keeps the c8–h3 diagonal open for the light-squared bishop (the QGD's 'problem piece').",
  children: [{
    san: 'Nf3',
    text: "Develop the knight. It controls e5 and gives Black fewer options than Nc3 here.",
    alts: { Nc3: 'Nc3 is also good. This course plays Nf3 first.' },
    children: [{
      san: 'Nf6',
      text: 'Black develops.',
      children: [{
        san: 'Nc3',
        text: 'Add pressure to d5. Now Black has to decide on a setup.',
        children: [slavMain, slavSemi, slavChebanenko],
      }],
    }],
  }],
};

// ---------- Queen's Gambit Accepted (2...dxc4) ----------

const qgaClassical: MoveNode = {
  san: 'e6', name: 'QGA: Classical', pop: 70,
  text: 'Black develops calmly. They will hit the center with ...c5.',
  children: [{
    san: 'Bxc4',
    text: 'Win the pawn back. Material is equal and White has a nice lead in development.',
    children: [{
      san: 'c5',
      text: "Black strikes at d4. This is the main way to fight White's center in the QGA.",
      children: [{
        san: 'O-O',
        text: 'Castle first.',
        children: [{
          san: 'a6',
          text: 'Black prepares ...b5 to gain space with tempo on the c4 bishop.',
          children: [{
            san: 'a4',
            text: "Stop ...b5. It costs a little queenside structure but keeps Black's play under control.",
            alts: { Bb3: 'Bb3 avoids the hit in advance. This course plays a4.', dxc5: 'dxc5 leads to a queen trade and an endgame-like position. This course plays a4.' },
            children: [{
              san: 'Nc6',
              text: 'Black develops and adds pressure to d4.',
              children: [{
                san: 'Qe2',
                text: 'Connect the rooks and prepare Rd1.',
                children: [{
                  san: 'cxd4',
                  text: 'Black releases the tension in the center.',
                  children: [{
                    san: 'Rd1',
                    text: 'Put the rook on the d-file before recapturing, so the rook backs up the d-pawn.',
                    children: [{
                      san: 'Be7',
                      text: 'Black develops.',
                      children: [{
                        san: 'exd4',
                        text: "Recapture. White has an isolated queen's pawn (IQP) on d4: it gives active pieces and kingside attacking chances.",
                        children: [{
                          san: 'O-O',
                          text: 'Black castles.',
                          children: [{
                            san: 'Nc3',
                            text: "Everything is developed. The plan is d5 or a kingside attack. You've learned the QGA Classical!",
                          }],
                        }],
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const qgaBg4: MoveNode = {
  san: 'Bg4', name: 'QGA: Bg4 Line', pop: 30,
  text: 'Black develops the bishop actively before playing ...e6, pinning the f3 knight.',
  children: [{
    san: 'Bxc4',
    text: 'Win the pawn back first.',
    children: [{
      san: 'e6',
      text: 'Black supports the center.',
      children: [{
        san: 'h3',
        text: 'Ask the bishop whether it wants to trade or retreat.',
        children: [{
          san: 'Bh5',
          text: 'Black keeps the pin.',
          children: [{
            san: 'Nc3',
            text: 'Develop with a view to e4.',
            children: [{
              san: 'Nbd7',
              text: 'Black develops.',
              children: [{
                san: 'O-O',
                text: 'Castle.',
                children: [{
                  san: 'Bd6',
                  text: 'Black develops the bishop.',
                  children: [{
                    san: 'e4',
                    text: "White builds a big center with e4. You've learned the QGA Bg4 line!",
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const qga: MoveNode = {
  san: 'dxc4', name: "Queen's Gambit Accepted", pop: 20,
  text: "Black accepts the gambit. Don't worry, this isn't a real pawn sacrifice. If Black tries to hold it with ...b5, White plays a4 and breaks the pawn chain. White will usually win the pawn back with Bxc4.",
  children: [{
    san: 'Nf3',
    text: "Develop and stop ...e5, which would free Black's game.",
    alts: { e4: 'e4 is popular and aggressive. This course plays the classical Nf3.', e3: 'e3 is also good. This course plays Nf3 first.' },
    mistakes: { Qa4: "Winning the pawn back with an early queen move just wastes time. Develop first; the pawn won't run away." },
    children: [{
      san: 'Nf6',
      text: 'Black develops.',
      children: [{
        san: 'e3',
        text: 'Open the f1 bishop so it can recapture on c4.',
        children: [qgaClassical, qgaBg4],
      }],
    }],
  }],
};

// ---------- Rare tries ----------

const albin: MoveNode = {
  san: 'e5', name: 'Albin Countergambit', pop: 2,
  text: "The Albin Countergambit: Black sacrifices a pawn to get a cramping pawn on d4. It's tricky, so you need to know the right setup.",
  children: [{
    san: 'dxe5',
    text: 'Take the pawn.',
    children: [{
      san: 'd4',
      text: 'Black advances and cramps White.',
      children: [{
        san: 'Nf3',
        text: "Develop the knight. It attacks d4 and protects e5.",
        mistakes: { e3: "The Lasker Trap! 4.e3? Bb4+ 5.Bd2 dxe3! 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+! and Black wins. Avoid e3 here." },
        children: [{
          san: 'Nc6',
          text: 'Black attacks e5.',
          children: [{
            san: 'g3',
            text: 'Fianchetto the bishop: on g2 it hits b7 and supports the queenside.',
            children: [{
              san: 'Be6',
              text: 'Black develops and prepares long castling.',
              children: [{
                san: 'Nbd2',
                text: 'Develop the knight to d2 (c3 is controlled by the d4 pawn).',
                children: [{
                  san: 'Qd7',
                  text: 'Black prepares ...O-O-O.',
                  children: [{
                    san: 'Bg2',
                    text: 'Complete the fianchetto.',
                    children: [{
                      san: 'O-O-O',
                      text: 'Black castles queenside.',
                      children: [{
                        san: 'O-O',
                        text: "Castle. White is a pawn up with a safe king. You've learned how to beat the Albin!",
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

const chigorin: MoveNode = {
  san: 'Nc6', name: 'Chigorin Defense', pop: 3,
  text: 'The Chigorin Defense: Black develops pieces quickly and is happy to give up the bishop pair to create imbalances.',
  children: [{
    san: 'Nf3',
    text: 'Develop and control e5.',
    children: [{
      san: 'Bg4',
      text: 'Black pins the knight to increase pressure on d4.',
      children: [{
        san: 'cxd5',
        text: 'Take on d5 now that the c8 bishop has left.',
        children: [{
          san: 'Bxf3',
          text: 'Black removes the knight first.',
          children: [{
            san: 'gxf3',
            text: "Recapture towards the center. White's structure is damaged, but White gets the bishop pair and the open g-file.",
            children: [{
              san: 'Qxd5',
              text: 'Black wins back the pawn.',
              children: [{
                san: 'e3',
                text: 'Solidify d4.',
                children: [{
                  san: 'e5',
                  text: 'Black hits the center.',
                  children: [{
                    san: 'Nc3',
                    text: 'Develop with tempo on the queen.',
                    children: [{
                      san: 'Bb4',
                      text: 'Black pins the knight.',
                      children: [{
                        san: 'Bd2',
                        text: 'Break the pin.',
                        children: [{
                          san: 'Bxc3',
                          text: 'Black gives up the bishop.',
                          children: [{
                            san: 'bxc3',
                            text: "Recapture towards the center. White has the two bishops and a strong center. You've learned the Chigorin!",
                          }],
                        }],
                      }],
                    }],
                  }],
                }],
              }],
            }],
          }],
        }],
      }],
    }],
  }],
};

export const queensGambitTree: MoveNode[] = [{
  san: 'd4',
  text: "Start with the queen's pawn. It controls e5 and c5 and is defended by the queen (unlike a pawn on e4).",
  children: [{
    san: 'd5', name: "Queen's Pawn Game",
    text: "Black mirrors with ...d5 and claims the center. (Against 1...Nf6 you'd be in Indian Defense territory, which is a different course.)",
    children: [{
      san: 'c4', name: "Queen's Gambit",
      text: "The Queen's Gambit! White offers the c-pawn to pull Black's d5 pawn away from the center. If Black takes, White builds a big center with e4 and usually wins the pawn back.",
      mistakes: { e4: 'Just loses a pawn: ...dxe4.' },
      alts: { Nf3: 'Nf3 is a fine move, but this is a Queen’s Gambit course. Play c4!', Bf4: 'That is the London System, a different course. Play c4!' },
      children: [qgd, slav, qga, chigorin, albin],
    }],
  }],
}];
