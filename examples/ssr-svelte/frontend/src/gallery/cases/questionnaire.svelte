<script lang="ts">
  import * as Questionnaire from '$lib/components/ui/questionnaire/index.js';
  let result = $state('');

  function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    result = `${answers.get('setup')} · ${answers.get('followUp')}`;
  }
</script>

<Questionnaire.Root class="max-w-md" onSubmit={submit}>
  <Questionnaire.Progress />
  <Questionnaire.Item name="setup" required>
    <Questionnaire.Title>安装体验如何？</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="顺利">顺利</Questionnaire.Choice>
      <Questionnaire.Choice value="需要指引">需要指引</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error>请选择一项。</Questionnaire.Error>
    <Questionnaire.Actions><Questionnaire.Next>下一步</Questionnaire.Next></Questionnaire.Actions>
  </Questionnaire.Item>
  <Questionnaire.Item name="followUp" required>
    <Questionnaire.Title>下一步想看什么？</Questionnaire.Title>
    <Questionnaire.Choices>
      <Questionnaire.Choice value="表单示例">表单示例</Questionnaire.Choice>
      <Questionnaire.Choice value="部署指南">部署指南</Questionnaire.Choice>
    </Questionnaire.Choices>
    <Questionnaire.Error>请选择一项。</Questionnaire.Error>
    <Questionnaire.Actions>
      <Questionnaire.Previous>上一步</Questionnaire.Previous>
      <Questionnaire.Submit>提交</Questionnaire.Submit>
    </Questionnaire.Actions>
  </Questionnaire.Item>
</Questionnaire.Root>
{#if result}<p role="status" class="mt-2">已提交：{result}</p>{/if}
