'use client';

import Alert from '@swiftpost/elysium/ui/base/Alert';
import Button from '@swiftpost/elysium/ui/base/Button';
import MenuItem from '@swiftpost/elysium/ui/base/MenuItem';
import Stack from '@swiftpost/elysium/ui/base/Stack';
import Text from '@swiftpost/elysium/ui/base/Text';
import TextField from '@swiftpost/elysium/ui/base/TextField';
import Link from '@swiftpost/elysium/ui/Link';
import { useState } from 'react';

import { contactPage } from '@/content/pages';
import { site } from '@/content/site';

const { form } = contactPage;

/**
 * A request form with no server behind it: sending opens the visitor's email program with the message written
 * out, addressed to the site. Nothing is stored or sent by the site itself, so it needs no backend and no
 * privacy notice of its own.
 */
const RequestForm: React.FC = () => {
  const [requestType, setRequestType] = useState<string>(form.requestTypes[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `${form.subjectPrefix}: ${requestType}`;
    const body = [
      message,
      '',
      `${form.nameLabel}: ${name}`,
      `${form.emailLabel}: ${email}`,
    ].join('\n');
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsSent(true);
  };

  return (
    <Stack
      component="form"
      spacing={2.5}
      onSubmit={handleSubmit}
      maxWidth="36em"
    >
      <Text variant="h3" component="h2">
        {form.heading}
      </Text>
      <TextField
        select
        label={form.requestTypeLabel}
        value={requestType}
        onChange={(event) => {
          setRequestType(event.target.value);
        }}
      >
        {form.requestTypes.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        required
        label={form.nameLabel}
        autoComplete="name"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
        }}
      />
      <TextField
        required
        type="email"
        label={form.emailLabel}
        autoComplete="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
        }}
      />
      <TextField
        required
        multiline
        minRows={5}
        label={form.messageLabel}
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
        }}
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        sx={{ alignSelf: 'flex-start' }}
      >
        {form.submitLabel}
      </Button>
      {isSent && (
        <Alert severity="info" role="status">
          {form.sentText}{' '}
          <Link href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </Link>
          .
        </Alert>
      )}
    </Stack>
  );
};

export default RequestForm;
