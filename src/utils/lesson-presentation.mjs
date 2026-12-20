const exerciseStart = /^\s*(?:Ejercicios?(?:\s+a realizar)?\s*:|Los ejercicios que.*\bson los siguientes\b.*|Deb[eé]is realizar los siguientes ejercicios.*|Debes realizar los siguientes ejercicios.*|Realiza los ejercicios siguientes.*|Contesta brevemente a las siguientes preguntas.*|Hay que entregar un trabajo.*)\s*$/i;
const administrationHeading = /^\s*(?:MATERIALES|CRITERIOS DE EVALUACI[ÓO]N|FORMATO DE ENTREGA|FECHA DE ENTREGA|BIBLIOGRAF[IÍ]A Y OTROS RECURSOS)\b/i;
const numberedExercise = /^[ \t]*(\d+)(?:\s*(?:º|°)\s*)?\s*(?:[.)]|[-–—])?\s*[-–—]?\s*(\S.*)$/;
const pageMarker = /^\s*(?:>\s*)?P[ÁA]GINA\s+\d+\s*(?:·|DE\b)/i;

export function prepareLessonContent(content, type) {
  if (type !== 'practice') return content;

  const lines = content.split('\n');
  const start = lines.findIndex((line) => exerciseStart.test(line));
  const fallbackStart = start < 0 ? lines.findIndex((line) => numberedExercise.test(line)) : -1;
  if (start < 0 && fallbackStart < 0) return '';

  const isAssignment = start >= 0 && /^\s*Hay que entregar un trabajo/i.test(lines[start]);
  const selectedLines = lines.slice(start >= 0 ? start + 1 : fallbackStart);
  const exercises = [];
  let hasNumberedExercises = false;

  for (const line of selectedLines) {
    if (administrationHeading.test(line) || (isAssignment && /^\s*Notas?:\s*$/i.test(line))) break;
    if (pageMarker.test(line)) continue;

    const item = line.match(numberedExercise);
    if (item) {
      hasNumberedExercises = true;
      exercises.push(`### 🧩 Ejercicio ${item[1]}`, '', item[2].trim());
      continue;
    }
    exercises.push(line);
  }

  const prepared = exercises.join('\n').trim();
  if (!prepared) return '';
  return hasNumberedExercises ? prepared : `## 🧩 Actividad\n\n${prepared}`;
}