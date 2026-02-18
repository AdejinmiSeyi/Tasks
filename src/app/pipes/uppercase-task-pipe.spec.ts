import { UppercaseTaskPipe } from './uppercase-task-pipe';

describe('UppercaseTaskPipe', () => {
  it('create an instance', () => {
    const pipe = new UppercaseTaskPipe();
    expect(pipe).toBeTruthy();
  });
});
