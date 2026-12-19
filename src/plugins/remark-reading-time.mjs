// Adds `minutesRead` to a post's frontmatter (available as
// `remarkPluginFrontmatter.minutesRead` after render()).
function text(node) {
  if (node.type === 'code' || node.type === 'math' || node.type === 'inlineMath') return '';
  if (typeof node.value === 'string') return node.value + ' ';
  return (node.children || []).map(text).join('');
}

export default function remarkReadingTime() {
  return (tree, file) => {
    const words = text(tree).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    file.data.astro.frontmatter.minutesRead = Math.max(1, Math.round(words / 220));
  };
}
