import type { Language } from '../shared/i18n'

// Each question has a correct answer, two alternatives and the sentence to reread.
type Question = [prompt: string, answer: string, other: string, other: string, clue: number, explanation: string]
type Story = {
  title: string
  lines: string[]
  questions: [Question, Question]
}

export const storyBank: Record<Language, Story[]> = {
  en: [
    {
      title: 'The midnight visitor',
      lines: [
        'Sam left a bowl of water on the porch before bed.',
        'In the morning, tiny muddy paw prints led from the bowl to the garden gate.',
        'A tuft of orange fur clung to the gate.',
        'Next door, a ginger cat was busy licking mud off its paws.',
      ],
      questions: [
        ['Where did the tracks end?', 'At the gate', 'At the river', 'At the bed', 1, 'Follow the tracks from the bowl to the gate.'],
        ['Who probably drank the water?', 'The cat next door', 'A blackbird', 'Sam', 3, 'Both the orange fur and the muddy paws fit the cat.'],
      ],
    },
    {
      title: 'A paper boat',
      lines: [
        'Lina folded two boats from the same sheet of paper.',
        'She rubbed a wax crayon all over one boat and left the other plain.',
        'In the pond, the plain boat soaked up water and sank.',
        'Drops rolled off the waxy boat as it sailed away.',
      ],
      questions: [
        ['What did Lina change?', 'The coating on one boat', 'The water in the pond', 'The size of the pond', 1, 'Only one boat had a coat of wax.'],
        ['Why did that boat stay afloat longer?', 'Wax kept water out.', 'It had a bigger sail.', 'The pond was dry.', 3, 'The drops rolled off instead of soaking into the paper.'],
      ],
    },
    {
      title: 'The noisy pocket',
      lines: [
        'On the way to school, Leo heard a little jingle with every step.',
        'He stopped walking and the sound stopped too.',
        'He took two coins out of his pocket and held one in each hand.',
        'He walked the rest of the way in silence.',
      ],
      questions: [
        ['What was in the pocket?', 'Two coins', 'A bell', 'Three keys', 2, 'Leo took out a coin for each hand.'],
        ['What made the jingle?', 'The coins hit each other.', 'A bike rode past.', 'A bird sang.', 3, 'When Leo separated the coins, the sound stopped.'],
      ],
    },
    {
      title: 'Post for Grandpa',
      lines: [
        'Grandpa lives across the sea, where it is already summer.',
        'Mia wanted to send him some snow from her garden.',
        'She carried a snowball inside to find a box.',
        'By the time she found one, there was a puddle on the table.',
        'Mia put a photo in the envelope instead.',
      ],
      questions: [
        ['What did Mia send?', 'A photo', 'A box of ice', 'A snowball', 4, 'The photo went into the envelope.'],
        ['Why did Mia change her plan?', 'Snow melts in the warmth.', 'The garden was empty.', 'Grandpa had moved.', 3, 'The snowball became a puddle before she could pack it.'],
      ],
    },
    {
      title: 'The window garden',
      lines: [
        'A bean plant on the windowsill leaned toward the glass.',
        'On Monday, Jo turned the pot so the plant leaned into the room.',
        'By Friday, the new leaves were facing the sunny window again.',
        'Jo marked the sunny side of the pot with a dot.',
      ],
      questions: [
        ['When did Jo turn the pot?', 'On Monday', 'On Friday', 'On Sunday', 1, 'Jo turned it on Monday and checked it on Friday.'],
        ['What might happen if Jo turns it again?', 'New leaves will turn toward the light.', 'The pot will get bigger.', 'The leaves will turn blue.', 2, 'The new leaves already changed direction once to face the light.'],
      ],
    },
    {
      title: 'Room for one more',
      lines: [
        'At lunch, a new boy stood by the door with his tray.',
        'Every chair at Pia’s table was taken, but one held only her backpack.',
        'Pia put the backpack on the floor and waved.',
        'The boy smiled and walked over.',
      ],
      questions: [
        ['Where did Pia put her backpack?', 'On the floor', 'By the door', 'On a tray', 2, 'She moved it from the chair to the floor.'],
        ['What did Pia mean by waving?', 'Come sit with us!', 'Please leave now!', 'Lunch is over!', 2, 'She made a space and invited the boy over.'],
      ],
    },
    {
      title: 'The last bus',
      lines: [
        'Nora and her dad reached the bus stop at seven.',
        'The sign said the last bus had left ten minutes earlier.',
        'Dad checked the map and pointed to a path through the park.',
        'They tied their shoelaces and set off.',
      ],
      questions: [
        ['Where did the path go?', 'Through the park', 'Over a bridge', 'Around a pond', 2, 'Dad found a path through the park on the map.'],
        ['Why did they decide to walk?', 'There were no more buses.', 'They lost the map.', 'They had no shoes.', 1, 'They arrived after the last bus had gone.'],
      ],
    },
    {
      title: 'A very long scarf',
      lines: [
        'In autumn, Ali started knitting a striped scarf for his sister.',
        'Each evening he added one stripe and hid the scarf under his bed.',
        'On the morning of her birthday, he wrapped it in yellow paper.',
        'His sister opened it and laughed as she wound it around her neck three times.',
      ],
      questions: [
        ['How often did Ali add a stripe?', 'Every evening', 'Once a week', 'Every morning', 1, 'Ali knitted a little more each evening.'],
        ['Why did he hide the scarf?', 'To keep the gift a surprise', 'To make it shorter', 'To dry the wool', 2, 'He saved it for his sister’s birthday.'],
      ],
    },
  ],
  de: [
    {
      title: 'Besuch in der Nacht',
      lines: [
        'Vor dem Schlafengehen stellte Sam eine Schale Wasser vor die Tür.',
        'Am Morgen führten kleine schlammige Pfotenspuren von der Schale bis zum Gartentor.',
        'Am Tor hing ein Büschel rotes Fell.',
        'Nebenan leckte sich eine rote Katze den Schlamm von den Pfoten.',
      ],
      questions: [
        ['Wo endeten die Spuren?', 'Am Gartentor', 'Am Fluss', 'Am Bett', 1, 'Die Spuren führten von der Schale bis zum Tor.'],
        ['Wer hat wohl aus der Schale getrunken?', 'Die Katze von nebenan', 'Eine Amsel', 'Sam', 3, 'Das rote Fell und die schlammigen Pfoten passen zur Katze.'],
      ],
    },
    {
      title: 'Das Papierboot',
      lines: [
        'Lina faltete zwei Boote aus demselben Blatt Papier.',
        'Ein Boot rieb sie mit einem Wachsmalstift ein, das andere ließ sie so, wie es war.',
        'Auf dem Teich sog sich das Boot ohne Wachs mit Wasser voll und sank.',
        'Vom anderen Boot perlten die Tropfen ab und es segelte davon.',
      ],
      questions: [
        ['Was hat Lina verändert?', 'Die Oberfläche eines Bootes', 'Das Wasser im Teich', 'Die Größe des Teiches', 1, 'Nur ein Boot bekam eine Schicht Wachs.'],
        ['Warum schwamm dieses Boot länger?', 'Das Wachs hielt Wasser ab.', 'Es hatte ein größeres Segel.', 'Der Teich war trocken.', 3, 'Die Tropfen perlten ab und drangen nicht ins Papier ein.'],
      ],
    },
    {
      title: 'Die laute Tasche',
      lines: [
        'Auf dem Schulweg hörte Leo bei jedem Schritt ein leises Klimpern.',
        'Als er stehen blieb, war es still.',
        'Er holte zwei Münzen aus der Hosentasche und nahm eine in jede Hand.',
        'Auf dem restlichen Weg hörte er nichts mehr.',
      ],
      questions: [
        ['Was war in der Tasche?', 'Zwei Münzen', 'Eine Glocke', 'Drei Schlüssel', 2, 'Leo nahm in jede Hand eine Münze.'],
        ['Woher kam das Klimpern?', 'Die Münzen stießen aneinander.', 'Ein Fahrrad fuhr vorbei.', 'Ein Vogel sang.', 3, 'Als Leo die Münzen trennte, verstummte das Klimpern.'],
      ],
    },
    {
      title: 'Post für Opa',
      lines: [
        'Opa wohnt auf der anderen Seite des Meeres, wo es schon Sommer ist.',
        'Mia wollte ihm Schnee aus ihrem Garten schicken.',
        'Sie nahm einen Schneeball mit ins Haus und suchte eine Schachtel.',
        'Als sie eine fand, war auf dem Tisch nur noch eine Pfütze.',
        'Mia steckte lieber ein Foto in einen Umschlag.',
      ],
      questions: [
        ['Was schickte Mia ab?', 'Ein Foto', 'Eine Schachtel Eis', 'Einen Schneeball', 4, 'Das Foto kam in den Umschlag.'],
        ['Warum änderte Mia ihren Plan?', 'Schnee schmilzt im Warmen.', 'Der Garten war leer.', 'Opa war umgezogen.', 3, 'Der Schneeball wurde schon beim Suchen zur Pfütze.'],
      ],
    },
    {
      title: 'Der Fenstergarten',
      lines: [
        'Auf der Fensterbank wuchs eine Bohne schräg zur Scheibe hin.',
        'Am Montag drehte Jo den Topf so, dass die Pflanze ins Zimmer zeigte.',
        'Am Freitag zeigten die neuen Blätter wieder zum sonnigen Fenster.',
        'Jo markierte die Sonnenseite des Topfes mit einem Punkt.',
      ],
      questions: [
        ['Wann drehte Jo den Topf?', 'Am Montag', 'Am Freitag', 'Am Sonntag', 1, 'Am Montag drehte Jo den Topf und am Freitag sah Jo nach.'],
        ['Was passiert wohl, wenn Jo den Topf noch einmal dreht?', 'Neue Blätter wachsen zum Licht.', 'Der Topf wird größer.', 'Die Blätter werden blau.', 2, 'Schon einmal wuchsen die Blätter wieder zum Licht.'],
      ],
    },
    {
      title: 'Ein Platz ist noch frei',
      lines: [
        'Beim Mittagessen stand ein neuer Junge mit seinem Tablett an der Tür.',
        'An Pias Tisch waren alle Stühle besetzt, aber auf einem lag nur ihr Rucksack.',
        'Pia stellte den Rucksack auf den Boden und winkte.',
        'Der Junge lächelte und kam zu ihr.',
      ],
      questions: [
        ['Wohin stellte Pia ihren Rucksack?', 'Auf den Boden', 'An die Tür', 'Auf ein Tablett', 2, 'Vom Stuhl kam der Rucksack auf den Boden.'],
        ['Was wollte Pia mit dem Winken sagen?', 'Setz dich zu uns!', 'Geh bitte weg!', 'Das Essen ist vorbei!', 2, 'Pia machte Platz und winkte den Jungen zu sich.'],
      ],
    },
    {
      title: 'Der letzte Bus',
      lines: [
        'Nora und ihr Papa kamen um sieben Uhr an der Haltestelle an.',
        'Laut Fahrplan war der letzte Bus schon vor zehn Minuten abgefahren.',
        'Papa sah auf die Karte und zeigte auf einen Weg durch den Park.',
        'Sie banden ihre Schuhe zu und gingen los.',
      ],
      questions: [
        ['Wo führte der Weg entlang?', 'Durch den Park', 'Über eine Brücke', 'Um einen Teich', 2, 'Papa fand auf der Karte einen Weg durch den Park.'],
        ['Warum gingen die beiden zu Fuß?', 'Es fuhr kein Bus mehr.', 'Die Karte war weg.', 'Sie hatten keine Schuhe.', 1, 'Der letzte Bus war schon weg, als sie ankamen.'],
      ],
    },
    {
      title: 'Ein sehr langer Schal',
      lines: [
        'Im Herbst begann Ali einen gestreiften Schal für seine Schwester zu stricken.',
        'Jeden Abend strickte er einen Streifen und versteckte den Schal unter seinem Bett.',
        'Am Morgen ihres Geburtstags wickelte er ihn in gelbes Papier.',
        'Seine Schwester packte ihn aus und lachte, als sie ihn dreimal um den Hals wickelte.',
      ],
      questions: [
        ['Wie oft strickte Ali einen Streifen?', 'Jeden Abend', 'Einmal pro Woche', 'Jeden Morgen', 1, 'Ali strickte jeden Abend ein Stück weiter.'],
        ['Warum versteckte er den Schal?', 'Das Geschenk sollte eine Überraschung sein.', 'Er wollte ihn kürzer machen.', 'Die Wolle sollte trocknen.', 2, 'Er hob ihn für den Geburtstag seiner Schwester auf.'],
      ],
    },
  ],
}
