const exerciseStart = /^\s*(?:Ejercicios?(?:\s+a realizar)?\s*:|Los ejercicios que.*\bson los siguientes\b.*|Deb[eé]is realizar los siguientes ejercicios.*|Debes realizar los siguientes ejercicios.*|Realiza los ejercicios siguientes.*|Contesta brevemente a las siguientes preguntas.*|Hay que entregar un trabajo.*)\s*$/i;
const administrationHeading = /^\s*(?:MATERIALES|CRITERIOS DE EVALUACI[ÓO]N|FORMATO DE ENTREGA|FECHA DE ENTREGA|BIBLIOGRAF[IÍ]A Y OTROS RECURSOS)\b/i;
const numberedExercise = /^[ \t]*(\d+)(?:\s*(?:º|°)\s*)?\s*(?:[.)]|[-–—])?\s*[-–—]?\s*(\S.*)$/;
const pageMarker = /^\s*(?:>\s*)?P[ÁA]GINA\s+\d+\s*(?:·|DE\b)/i;
const markdownFence = /^\s*(`{3,}|~{3,})/;
const numberedSectionHeading = /^\s*(\d+(?:\.\d+){1,3}\.?)[ \t]+(\S.*)$/;
const numberedUppercaseHeading = /^\s*(\d+)\.\s+(\S.*)$/;
const codePatterns = [
  { language: 'php', pattern: /^\s*(?:&lt;|<)\?php\b/i },
  { language: 'html', pattern: /^\s*(?:&lt;|<)\s*(?:\/?[a-z][\w:-]*\b|!doctype\b|!--)/i },
  { language: 'javascript', pattern: /^\s*(?:\$\s*\(|jQuery\s*\()/ },
  { language: 'javascript', pattern: /^\s*(?:\}\);|\}\)\([^)]*\);)\s*$/ },
  { language: 'javascript', pattern: /^\s*(?:(?:async\s+)?function\b|(?:var|let|const|class|interface|type)\s+|(?:else\s+)?if\s*\(|(?:for|while|switch|catch|try)\s*\(|return\b|(?:alert|prompt|confirm|console\.|document\.|window\.|XMLHttpRequest\b|addEventListener\b|setTimeout\b|setInterval\b|new\s+[A-Z]\w*\b)|[$\w.[\]'"`]+\s*\([^)]*$|[$\w.[\]'"`]+\s*\([^)]*\)\s*;?\s*$|[$\w.[\]'"`]+\s*(?:=|\+=|-=|\+\+|--)\s*.+;?\s*$|[$\w.]+\([^)]*\)(?:\.[\w$]+|\[[^\]]+\])+\s*(?:=|\+=|-=)\s*.+;?\s*$|\/\/|\/\*|\*\/|[{}]\s*;?\s*$)/ },
  { language: 'css', pattern: /^\s*(?:[.#]?[\w-]+(?:\s*[>+~]\s*[.#]?[\w-]+)*\s*\{|[\w-]+\s*:\s*[^:;]+;\s*$)/ },
];

function codeLanguage(line) {
  return codePatterns.find(({ pattern }) => pattern.test(line))?.language;
}

function isCodeContinuation(line) {
  return /^\s*[\w:-]+\s*=\s*[^=].*[)>;]\s*$/.test(line)
    || /^\s*[})]+;?\s*$/.test(line)
    || /^\s*\}\)\s*\([^)]*\);\s*$/.test(line)
    || /^\s*(?:\?>|-->)\s*$/.test(line)
    || /^\s*(?:else\s*\{|\}\s*else\s*\{|\}\s*catch\b|\}\s*finally\b|[,;)]\s*)\s*$/.test(line);
}

function hasIncompleteJavaScript(line) {
  let quote;
  let escaped = false;
  const openDelimiters = [];
  const quotePairs = { '"': '"', "'": "'", '`': '`', '“': '”', '‘': '’' };

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === quotePairs[quote]) quote = undefined;
      continue;
    }
    if (character === '/' && line[index + 1] === '/') break;
    if (quotePairs[character]) quote = character;
    else if (character === '(' || character === '[') openDelimiters.push(character);
    else if ((character === ')' && openDelimiters.at(-1) === '(')
      || (character === ']' && openDelimiters.at(-1) === '[')) openDelimiters.pop();
  }

  return Boolean(quote || openDelimiters.length || /[=+*/.,]\s*$/.test(line));
}

function decodeCodeEntities(line) {
  return line.replace(/&(?:lt|gt|amp|quot|#39);/gi, (entity) => ({
    '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'",
  })[entity.toLowerCase()] ?? entity);
}

function removeCommonIndent(lines) {
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^[ \t]*/)[0].length);
  const commonIndent = Math.min(...indents);

  return lines.map((line) => line.trim() ? line.slice(commonIndent).replace(/[ \t]+$/, '') : '');
}

function formatCodeExamples(content) {
  const lines = content.split('\n');
  const formatted = [];
  let pendingJavaScriptContinuation = false;

  for (let index = 0; index < lines.length;) {
    const fence = lines[index].match(markdownFence);
    if (fence) {
      const marker = fence[1][0];
      do {
        formatted.push(lines[index]);
        index += 1;
      } while (index < lines.length && !(lines[index].match(markdownFence)?.[1][0] === marker));
      if (index < lines.length) {
        formatted.push(lines[index]);
        index += 1;
      }
      continue;
    }

    if (pageMarker.test(lines[index]) || (!lines[index].trim() && pendingJavaScriptContinuation)) {
      formatted.push(lines[index]);
      index += 1;
      continue;
    }

    const language = codeLanguage(lines[index]) ?? (pendingJavaScriptContinuation ? 'javascript' : undefined);
    if (!language) {
      formatted.push(lines[index]);
      index += 1;
      continue;
    }
    pendingJavaScriptContinuation = false;

    const codeLines = [lines[index]];
    index += 1;
    while (index < lines.length && !markdownFence.test(lines[index])) {
      if (pageMarker.test(lines[index])) {
        const currentLanguage = codeLanguage(codeLines.at(-1)) ?? language;
        pendingJavaScriptContinuation = currentLanguage === 'javascript' && hasIncompleteJavaScript(codeLines.at(-1));
        break;
      }
      if (!lines[index].trim()) {
        const currentLanguage = codeLanguage(codeLines.at(-1)) ?? language;
        if (currentLanguage === 'javascript' && hasIncompleteJavaScript(codeLines.at(-1))) {
          index += 1;
          continue;
        }
        if (index + 1 < lines.length
          && (codeLanguage(lines[index + 1]) === language || isCodeContinuation(lines[index + 1]))) {
          codeLines.push('');
          index += 1;
          continue;
        }
        break;
      }
      const currentLanguage = codeLanguage(codeLines.at(-1)) ?? language;
      if (currentLanguage === 'javascript' && (hasIncompleteJavaScript(codeLines.at(-1))
        || /^\s*[+*/.,]/.test(lines[index]))) {
        codeLines[codeLines.length - 1] = `${codeLines.at(-1).trimEnd()} ${lines[index].trim()}`;
        index += 1;
        continue;
      }
      if (!codeLanguage(lines[index]) && !isCodeContinuation(lines[index])) break;
      codeLines.push(lines[index]);
      index += 1;
    }

    if (formatted.length && formatted.at(-1).trim()) formatted.push('');
    formatted.push(`\`\`\`${language}`, ...removeCommonIndent(codeLines).map(decodeCodeEntities), '\`\`\`', '');
  }

  return formatted.join('\n');
}

function formatNumberedSectionHeadings(content) {
  const lines = content.split('\n');
  const formatted = [];
  let fenceCharacter;
  let firstPageContentPending = false;

  const isUppercaseTitle = (value) => {
    const title = value.trim();
    return title.length <= 80
      && title.split(/\s+/).length <= 8
      && /[A-ZÁÉÍÓÚÜÑ]/.test(title)
      && title === title.toLocaleUpperCase('es')
      && !/^(?:PULSAR|ESTA LISTA|EJEMPLO\b)/i.test(title);
  };
  const isPageTitle = (value) => value.length <= 80
    && value.split(/\s+/).length <= 10
    && /^[A-ZÁÉÍÓÚÜÑ]/.test(value)
    && /[a-záéíóúüñ]/.test(value)
    && !/[.!?]$/.test(value)
    && !/página\s+\d+/i.test(value);

  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    const page = line.match(pageMarker) && line.match(/P[ÁA]GINA\s+(\d+)/i);
    if (page) {
      firstPageContentPending = Number(page[1]) === 1;
      formatted.push(line);
      index += 1;
      continue;
    }

    const fence = line.match(markdownFence);
    if (fence) {
      if (!fenceCharacter) fenceCharacter = fence[1][0];
      else if (fence[1][0] === fenceCharacter) fenceCharacter = undefined;
      firstPageContentPending = false;
      formatted.push(line);
      index += 1;
      continue;
    }
    if (fenceCharacter) {
      formatted.push(line);
      index += 1;
      continue;
    }

    if (firstPageContentPending && !line.trim()) {
      formatted.push(line);
      index += 1;
      continue;
    }
    if (firstPageContentPending) {
      firstPageContentPending = false;
      if (isPageTitle(line.trim())) {
        formatted.push(`## ${line.trim()}`);
        index += 1;
        continue;
      }
    }

    const section = line.match(numberedSectionHeading);
    if (section) {
      const number = section[1].replace(/\.$/, '');
      const depth = Math.min(4, number.split('.').length);
      formatted.push(`${'#'.repeat(depth)} ${number}. ${section[2].trim()}`);
      index += 1;
      continue;
    }

    const uppercaseHeading = line.match(numberedUppercaseHeading);
    const title = uppercaseHeading?.[2].trim();
    const nextLine = lines[index + 1] ?? '';
    const currentIndent = line.match(/^[ \t]*/)[0].length;
    const nextIndent = nextLine.match(/^[ \t]*/)[0].length;
    const hasIndentedSublist = nextLine.trim() && nextIndent > currentIndent && /^\s*\d+[.)]/.test(nextLine);
    const isNumberedTitle = title && (isUppercaseTitle(title)
      || (title.length <= 80 && /^[A-ZÁÉÍÓÚÜÑ]/.test(title) && /[a-záéíóúüñ]/.test(title)
        && (/[.!?]$/.test(title) || hasIndentedSublist)));

    if (uppercaseHeading && isNumberedTitle) {
      const title = [uppercaseHeading[2].trim()];
      let nextLine = index + 1;
      while (nextLine < lines.length && lines[nextLine].trim() && isUppercaseTitle(lines[nextLine].trim())) {
        title.push(lines[nextLine].trim());
        nextLine += 1;
      }
      formatted.push(`## ${uppercaseHeading[1]}. ${title.join(' ')}`);
      index = nextLine;
      continue;
    }

    if (isUppercaseTitle(line)) {
      formatted.push(`## ${line.trim()}`);
      index += 1;
      continue;
    }

    formatted.push(line);
    index += 1;
  }

  return formatted.join('\n');
}

export function prepareLessonContent(content, type) {
  if (type !== 'practice') return formatNumberedSectionHeadings(formatCodeExamples(content));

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
      exercises.push(`### Ejercicio ${item[1]}`, '', item[2].trim());
      continue;
    }
    exercises.push(line);
  }

  const prepared = exercises.join('\n').trim();
  if (!prepared) return '';
  return hasNumberedExercises ? prepared : `## Actividad\n\n${prepared}`;
}