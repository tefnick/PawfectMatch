"use client";

import { createMessage } from '@/app/actions/messageActions';
import { messageSchema, MessageSchema } from '@/lib/schemas/messageSchema'
import { handleFormServerErrors } from '@/lib/util';
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Input } from '@nextui-org/react'
import { useParams, useRouter } from 'next/navigation';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { HiPaperAirplane } from 'react-icons/hi2'
import { toast } from 'react-toastify';

export default function ChatForm() {
  const router = useRouter();
  const params = useParams<{userId: string}>();
  const { register, handleSubmit, reset, setError, setFocus,
    formState: { errors, isSubmitting, isValid }} = useForm<MessageSchema>({
      resolver: zodResolver(messageSchema),
      // mode: 'onChange',
    })

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      setFocus("text", { shouldSelect: false });
    }
  }, [setFocus]);

  const onSubmit = async (data: MessageSchema) => {
    const result = await createMessage(params.userId, data);
    if (result.status === "error") {
      handleFormServerErrors(result, setError)
    } else {
      reset(); // clear form 
      router.refresh(); // refresh the page to show the new message
      setTimeout(() => setFocus("text"), 50); // set focus back to the input
    }
  }

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)}
      className="w-full"
    >
      <div className="flex items-center gap-2">
        <Input
          fullWidth
          aria-label='Message'
          placeholder='Type your message...'
          variant='faded'
          {...register("text")}
          isInvalid={!!errors.text}
          errorMessage={errors.text?.message}
        />

        <Button
          type="submit"
          isIconOnly
          aria-label="Send message"
          className="size-11 min-w-11 shrink-0"
          color='secondary'
          radius='full'
          isLoading={isSubmitting}
          isDisabled={!isValid || isSubmitting}
        >
          <HiPaperAirplane size={18}/>
        </Button>
      </div>
      <div className="flex flex-col">
        {errors.root?.serverError && (
              <p className='text-danger text-sm'>{errors.root?.serverError.message}</p>
        )}
      </div>
    </form>
  )
}
