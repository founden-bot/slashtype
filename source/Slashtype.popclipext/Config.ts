// #popclip
// name: Save to Slashtype
// identifier: co.slashtype.popclip.extension.save
// description: Save the selected text as a reusable /keyword snippet in Slashtype.
// keywords: text expander snippets shortcuts templates slashtype
// popclip version: 6260
// icon: symbol:slash.circle
// app:
//   name: Slashtype
//   link: https://slashtype.co

export function action(input: Input) {
  const text = input.text.trim();
  if (!text) return;
  const url = new URL("https://slashtype.co/app");
  url.searchParams.set("new", "1");
  url.searchParams.set("text", text.slice(0, 8000));
  popclip.openUrl(url);
}
