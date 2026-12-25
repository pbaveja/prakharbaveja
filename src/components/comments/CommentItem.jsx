'use client'

import { useState } from 'react'
import clsx from 'clsx'

import { CommentBody } from '@/components/comments/CommentBody'
import { CommentForm, GoogleIcon } from '@/components/comments/CommentForm'
import { GitHubIcon } from '@/components/SocialIcons'
import { formatRelativeTime } from '@/lib/formatDate'

function Avatar({ comment }) {
  if (comment.authorImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={comment.authorImage}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-8 w-8 flex-none border border-rule bg-white"
      />
    )
  }

  let initial = (comment.authorName || '?').trim().charAt(0).toUpperCase()
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 flex-none items-center justify-center border border-rule text-sm text-muted"
    >
      {initial}
    </span>
  )
}

function Badge({ className, children }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center border px-1.5 text-[0.6875rem] uppercase leading-4 tracking-[0.06em]',
        className,
      )}
    >
      {children}
    </span>
  )
}

function AuthorBadge({ comment }) {
  if (comment.isAdmin) {
    return <Badge className="border-accent text-accent">Author</Badge>
  }
  if (comment.isGuest) {
    return (
      <Badge className="border-rule text-muted">
        Guest
      </Badge>
    )
  }
  if (comment.provider === 'github') {
    return (
      <span title="Signed in with GitHub">
        <GitHubIcon className="h-3.5 w-3.5 fill-muted" />
      </span>
    )
  }
  if (comment.provider === 'google') {
    return (
      <span title="Signed in with Google">
        <GoogleIcon className="h-3.5 w-3.5" />
      </span>
    )
  }
  return null
}

function ActionButton(props) {
  return (
    <button
      type="button"
      className="text-xs text-muted underline-offset-2 hover:text-accent hover:underline disabled:opacity-50"
      {...props}
    />
  )
}

export function CommentItem({ comment, slug, viewer, canReply, onPosted, onDelete }) {
  let [replying, setReplying] = useState(false)
  let [deleting, setDeleting] = useState(false)
  let [error, setError] = useState(null)

  async function handleDelete() {
    if (!window.confirm('Delete this comment? This cannot be undone.')) return
    setDeleting(true)
    setError(null)
    try {
      await onDelete(comment.id)
    } catch (err) {
      setError(err.message)
      setDeleting(false)
    }
  }

  let exactTime = new Date(comment.createdAt).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div className="flex gap-3">
      {comment.deleted ? (
        <span className="h-8 w-8 flex-none border border-dashed border-rule" />
      ) : (
        <Avatar comment={comment} />
      )}

      <div className="min-w-0 flex-auto">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          {comment.deleted ? (
            <span className="italic text-muted">[deleted]</span>
          ) : (
            <>
              <span className="font-medium text-heading">{comment.authorName}</span>
              <AuthorBadge comment={comment} />
            </>
          )}
          <time
            dateTime={comment.createdAt}
            title={exactTime}
            className="text-xs text-muted"
          >
            {formatRelativeTime(comment.createdAt)}
          </time>
        </div>

        {!comment.deleted && (
          <>
            <CommentBody>{comment.body}</CommentBody>

            <div className="mt-1 flex items-center gap-4">
              {canReply && (
                <ActionButton onClick={() => setReplying((value) => !value)}>
                  {replying ? 'Cancel reply' : 'Reply'}
                </ActionButton>
              )}
              {comment.isMine && (
                <ActionButton onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Deleting…' : 'Delete'}
                </ActionButton>
              )}
            </div>
            {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
          </>
        )}

        {replying && (
          <div className="mt-3">
            <CommentForm
              slug={slug}
              viewer={viewer}
              parentId={comment.id}
              autoFocus
              onCancel={() => setReplying(false)}
              onPosted={(reply) => {
                setReplying(false)
                onPosted(reply)
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
