import { Mark, mergeAttributes } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    docComment: {
      /** Anchor a comment thread to the current selection. */
      setComment: (commentId: string) => ReturnType;
      /** Remove a thread's anchor everywhere in the doc (= resolve it). */
      unsetComment: (commentId: string) => ReturnType;
    };
  }
}

/**
 * A comment thread anchored to a run of text (Claude Docs / Google Docs
 * style). The mark carries only the root comment's id; the conversation lives
 * in the polymorphic Comment engine (targetType = collaborationDoc). Resolving
 * removes the mark, so "is this thread open?" = "is its id still in the doc?".
 */
export const CommentMark = Mark.create({
  name: "comment",
  inclusive: false,
  excludes: "",

  addAttributes() {
    return {
      commentId: {
        default: null,
        parseHTML: (el) => el.getAttribute("data-comment-id"),
        renderHTML: (attrs) => (attrs.commentId ? { "data-comment-id": attrs.commentId } : {}),
      },
    };
  },

  parseHTML() {
    return [{ tag: "mark[data-comment-id]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return ["mark", mergeAttributes(HTMLAttributes, { class: "doc-comment" }), 0];
  },

  addCommands() {
    return {
      setComment:
        (commentId) =>
        ({ commands }) =>
          commands.setMark(this.name, { commentId }),
      unsetComment:
        (commentId) =>
        ({ tr, state, dispatch }) => {
          const type = state.schema.marks[this.name];
          let found = false;
          state.doc.descendants((node, pos) => {
            for (const mark of node.marks) {
              if (mark.type === type && mark.attrs.commentId === commentId) {
                tr.removeMark(pos, pos + node.nodeSize, mark);
                found = true;
              }
            }
          });
          if (found && dispatch) dispatch(tr);
          return found;
        },
    };
  },
});
