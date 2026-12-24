// #popclip
// name: Save to Slashtype
// identifier: co.slashtype.popclip.extension.save
// description: Save the selected text as a reusable /keyword snippet in Slashtype.
// keywords: text expander snippets shortcuts templates slashtype
// popclipVersion: 6285
// icon: symbol:slash.circle
// app:
//   name: Slashtype
//   link: https://slashtype.co

/**
 * The address of a new snippet with this text. The text stands after the "#", the part of an address a browser
 * keeps to itself and never sends to the website.
 */
function address(text: string): string {
  return "https://slashtype.co/app#new=" + encodeURIComponent(text.trim());
}

export const action: ActionFunction = async (input) => {
  if (input.text.trim()) await popclip.openUrl(address(input.text));
};

export function test() {
  const texts = ["  Thanks for reaching out!\nHappy to help.  ", "ありがとうございます".repeat(600), "100% & #1? a+b=c \"quoted\" 🙂", "x".repeat(60000)];
  for (const text of texts) {
    const [page, held] = address(text).split("#new=");
    if (page !== "https://slashtype.co/app" || decodeURIComponent(held) !== text.trim()) {
      throw new Error("The address does not hold the text: " + text.slice(0, 20));
    }
  }
  print(`${texts.length} selections come through whole`);
}
