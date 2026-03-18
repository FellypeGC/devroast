import { faker } from '@faker-js/faker';
import postgres from 'postgres';
import 'dotenv/config';

const connectionString =
  process.env.DATABASE_URL ||
  'postgres://postgres:postgres@127.0.0.1:5433/nlw_operator';

const client = postgres(connectionString);

const languages = [
  'javascript',
  'typescript',
  'python',
  'java',
  'csharp',
  'go',
  'rust',
  'ruby',
  'php',
  'sql',
  'html',
  'css',
];

const roastComments = [
  'Este código é tão ruim que até o compilador está a chorar.',
  'Sinceramente? Isso é um insulto à programação.',
  'Meuavo programava melhor que isso.',
  'Este código tem mais bugs do que linhas.',
  'A Performance? Nem vamos falar sobre isso.',
  'Isso deveria ser ilegal.',
  'Parabéns, você criou um monstro.',
  'Por favor, apague isso antes que alguém veja.',
  'Eu não sei o que é pior: isso ou o JavaScript.',
  'Sério, que caos é esse?',
  'Este código precisa de terapia.',
  'O que eu estou a ver? Isso não é código, é arte moderna.',
  'Se isto fosse um filme, seria um terror.',
  'Eu preferia escrever assembly.',
  'Isso merece um prêmio: pior código do ano.',
  'Por favor, preciso de bleach para os meus olhos.',
  'Este código é um perigo público.',
  'Eu tenho perguntas, mas nenhuma resposta.',
  'Isso não é técnica, é magia negra.',
  'O autor deveria ter vergonha.',
  'Isso é o que acontece quando se copia do Stack Overflow sem entender.',
  'Epic fail, meu caro.',
  'Isso nem funciona, né?',
  'Não, não e não. Apenas... não.',
  'Isso precisa ser visto para ser acreditado.',
  'Meus olhos estão a sangrar.',
  'Isto é uma calamidade pública.',
  'O mínimo que posso fazer é fingir que não vi.',
  'Que desastre completo.',
  'Eu tenho pena de quem tiver que dar manutenção nisso.',
];

const badCodeExamples = [
  { lang: 'javascript', code: "eval(document.getElementById('input').value)" },
  { lang: 'javascript', code: 'var x = 1;\nvar x = 2;\nvar x = 3;' },
  {
    lang: 'javascript',
    code: 'if (x == true) { return true; } else if (x == false) { return false; }',
  },
  { lang: 'javascript', code: 'function doSomething() {\n  // TODO\n}' },
  { lang: 'javascript', code: 'const arr = new Array();' },
  { lang: 'javascript', code: 'setTimeout(function() { }, 0);' },
  { lang: 'typescript', code: "any: any = 'anything goes here';" },
  {
    lang: 'typescript',
    code: 'interface Empty {}\nclass Foo implements Empty {}',
  },
  { lang: 'typescript', code: 'type Any = any;\nconst x: Any = 42;' },
  { lang: 'python', code: "from sys import *\nprint('hello')" },
  { lang: 'python', code: 'x = []\nfor i in range(10):\n    x.append(i)' },
  {
    lang: 'python',
    code: 'class Foo:\n    pass\n    def bar(self):\n        pass',
  },
  { lang: 'java', code: 'String s = null;\nif (s.equals("test")) {}' },
  {
    lang: 'java',
    code: 'public class Foo {\n    public void doSomething() {\n        // TODO\n    }\n}',
  },
  { lang: 'sql', code: 'SELECT * FROM users WHERE 1=1' },
  { lang: 'sql', code: 'SELECT * -- comment\nFROM users' },
  {
    lang: 'go',
    code: 'func main() {\n    var x interface{}\n    x = "string"\n}',
  },
  { lang: 'rust', code: 'let mut x = Vec::new();\nx.push(1);' },
  { lang: 'csharp', code: 'var list = new ArrayList();\nlist.Add(1);' },
  {
    lang: 'html',
    code: "<div style='background:red;color:white;padding:10px'>",
  },
  { lang: 'css', code: '.foo { margin-left: 10px; margin-left: 20px; }' },
];

function generateAnalysisResult() {
  const issues = [];
  const numIssues = faker.number.int({ min: 2, max: 5 });

  for (let i = 0; i < numIssues; i++) {
    const type = faker.helpers.arrayElement([
      'critical',
      'warning',
      'success',
    ]) as 'critical' | 'warning' | 'success';
    issues.push({
      type,
      title: faker.lorem.sentence({ min: 3, max: 8 }),
      description: faker.lorem.paragraph(),
      line: faker.number.int({ min: 1, max: 50 }),
    });
  }

  return {
    issues,
    summary: faker.lorem.sentence(),
    suggestions: [faker.lorem.sentence(), faker.lorem.sentence()],
  };
}

async function seed() {
  console.log('🌱 Starting seed...');

  await client`DELETE FROM analyses`;
  console.log('🗑️  Cleared existing analyses');

  const analyses = [];

  for (let i = 0; i < 100; i++) {
    const codeExample = faker.helpers.arrayElement(badCodeExamples);
    const mode = faker.helpers.arrayElement(['serious', 'roast']) as
      | 'serious'
      | 'roast';
    const score = parseFloat(
      faker.number.float({ fractionDigits: 1, min: 0.5, max: 10 }).toFixed(1)
    );

    analyses.push({
      code: codeExample.code,
      language: codeExample.lang,
      mode,
      score,
      analysis_result: generateAnalysisResult(),
      roast_comment:
        mode === 'roast' ? faker.helpers.arrayElement(roastComments) : null,
    });
  }

  for (const analysis of analyses) {
    await client`
      INSERT INTO analyses (code, language, mode, score, analysis_result, roast_comment, created_at)
      VALUES (
        ${analysis.code},
        ${analysis.language},
        ${analysis.mode},
        ${analysis.score},
        ${JSON.stringify(analysis.analysis_result)},
        ${analysis.roast_comment},
        ${faker.date.past({ years: 1 })}
      )
    `;
  }

  console.log(`✅ Seeded ${analyses.length} analyses`);

  const countResult = await client`SELECT COUNT(*) as count FROM analyses`;
  console.log(`📊 Total analyses in database: ${countResult[0].count}`);

  await client.end();
}

seed().catch(console.error);
