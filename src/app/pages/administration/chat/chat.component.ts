import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FacadeService } from '../../../core/services/facade.service';
import { IMessage } from '../../../core/models/message';
import { ICommonFilterOptions } from '../../../core/models/commonFilterOptions';
import { IChatMessagesResponse } from '../../../core/models/chatMessagesResponse';
import { IUserDetailsResponse } from '../../../core/models/userResponse';
import { IUserDetails } from '../../../core/models/user';
import { MessageStatus } from '../../../core/models/messageStatus';
import { SharedModule } from '../../../shared/shared.module';
import { NgClass } from '@angular/common';
import { fadeSubmitMessage } from '../../../shared/animations/fade';
import { PickerComponent } from '@ctrl/ngx-emoji-mart';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import {
  IMessageFailed,
  IMessageSent,
  IUserStatusChanged,
} from '../../../core/models/signalR';

@Component({
  selector: 'app-chat',
  imports: [SharedModule, NgClass, PickerComponent, ConfirmDialogComponent],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
  animations: [fadeSubmitMessage],
})
export class ChatComponent implements OnInit, OnDestroy {
  @ViewChild('messagesContainer') messagesContainer: ElementRef<HTMLDivElement>;
  @ViewChild('messageInput') messageInput: ElementRef<HTMLInputElement>;
  @ViewChild('emojisContainer') emojisContainer: ElementRef;
  @ViewChild('emojisButton') emojisButton: ElementRef;
  subscription: Subscription;
  receiverUserId: number;
  chatMessages: IMessage[];
  filterOptions: ICommonFilterOptions;
  chatMessagesCount: number;
  userDetails: IUserDetails;
  loggedInUserId: number;
  showSubmit = false;
  showEmojis = false;
  message: string;
  messageStatus = MessageStatus;
  startTyping = false;
  showTyping = false;
  showScrollDown = false;
  deletedMessageId: number | null = null;
  editingMessageId: number | null = null;
  constructor(
    private readonly acRoute: ActivatedRoute,
    private readonly facade: FacadeService,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    this.filterOptions = {
      pageNumber: 1,
      pageSize: 20,
    };
    this.loggedInUserId = this.facade.authService.getUser().userId;
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.receiverUserId = +qParams.get('receiverUserId')!;
      this.facade.signalRService.joinChat(this.receiverUserId);
      this.facade.signalRService.onUserStatusChanged(
        (userStatusChanged: IUserStatusChanged) => {
          if (this.userDetails.id == userStatusChanged.userId)
            this.userDetails.isUserActive = userStatusChanged.isActive;
        }
      );
      this.facade.signalRService.onSendMessage((messageSent: IMessageSent) => {
        const messageIndex = this.chatMessages.findIndex((x) => x.id == 0);
        if (messageIndex) {
          this.chatMessages[messageIndex].id = messageSent.messageId;
          this.chatMessages[messageIndex].status = messageSent.status;
        }
      });
      this.facade.signalRService.onMessageFailed(
        (messageFailed: IMessageFailed) => {
          const messageIndex = this.chatMessages.findIndex(
            (x) =>
              x.userId == messageFailed.senderId &&
              x.receiverId == messageFailed.receiverId &&
              x.body == messageFailed.body
          );
          if (messageIndex)
            this.chatMessages[messageIndex].status = MessageStatus.failed;
        }
      );
      this.facade.signalRService.onReceiveMessage((message: IMessage) => {
        this.chatMessages.push(message);
        requestAnimationFrame(() => {
          this.scrollDown();
        });
        this.facade.soundsService.play('received');
      });
      this.facade.signalRService.onReceiveTypingFlag((isTyping: boolean) => {
        this.showTyping = isTyping;
      });
      this.facade.signalRService.onMessagesDelivered(() => {
        this.chatMessages.forEach((message: IMessage) => {
          if (message.status == MessageStatus.sent) {
            message.status = MessageStatus.delivered;
          }
        });
      });
      this.facade.signalRService.onMessagesRead(() => {
        this.chatMessages.forEach((message: IMessage) => {
          if (message.status == MessageStatus.delivered) {
            message.status = MessageStatus.read;
          }
        });
      });
      this.facade.signalRService.onDeleteMessage((messageId: number) => {
        const messageIndex = this.chatMessages.findIndex(
          (x) => x.id == messageId
        );
        if (messageIndex) this.chatMessages[messageIndex].isDeleted = true;
      });
      this.facade.signalRService.onMessageDeleteOrUpdateFailed(() => {
        this.facade.dialogService.showDialog(
          'Error Found',
          'Something went wrong, Please try again'
        );
      });
      this.facade.signalRService.onMessageUpdated((message: IMessage) => {
        const messageIndex = this.chatMessages.findIndex(
          (x) => x.id == message.id
        );
        if (messageIndex) {
          this.chatMessages[messageIndex].body = message.body;
          this.chatMessages[messageIndex].isUpdated = true;
          this.chatMessages[messageIndex].modifiedDate = message.modifiedDate;
        }
      });
      this.getUserDetails();
      this.getAllMessages();
    });
  }
  getUserDetails() {
    this.facade.usersService.getUserById(this.receiverUserId).subscribe({
      next: (res: IUserDetailsResponse) => {
        this.userDetails = res.data;
      },
      error: () => {
        this.router.navigate(['/administration']);
      },
    });
  }
  getAllMessages() {
    this.facade.chatsService
      .getChatMessages(this.filterOptions, this.receiverUserId)
      .subscribe((res: IChatMessagesResponse) => {
        this.chatMessages = res.data.data;
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.chatMessagesCount = res.data.totalCount;
        if (res.data.data.length > 0) {
          setTimeout(() => {
            this.scrollDown();
          }, 100);
        }
        this.facade.signalRService.markAllMessagesAsRead(
          this.receiverUserId,
          this.loggedInUserId
        );
        requestAnimationFrame(() => {
          this.messageInput?.nativeElement?.focus();
        });
      });
  }
  scrollDown() {
    const element = this.messagesContainer?.nativeElement;
    element.scrollTo({
      behavior: 'smooth',
      top: element.scrollHeight,
    });
  }
  showMoreChatMessages() {
    this.filterOptions.pageNumber++;
    this.facade.chatsService
      .getChatMessages(this.filterOptions, this.receiverUserId)
      .subscribe((res: IChatMessagesResponse) => {
        const container = this.messagesContainer.nativeElement;
        const previousHeight = container.scrollHeight;
        const previousTop = container.scrollTop;
        this.chatMessages.unshift(...res.data.data);
        requestAnimationFrame(() => {
          const newHeight = container.scrollHeight;
          container.scrollTop = previousTop + (newHeight - previousHeight);
        });
        this.filterOptions.pageNumber = res.data.pageNumber;
        this.filterOptions.pageSize = res.data.pageSize;
        this.chatMessagesCount = res.data.totalCount;
      });
  }
  onChangeMessage(event: any) {
    const input = event.target as HTMLInputElement;
    if (!this.startTyping && input.value && !this.editingMessageId) {
      this.startTyping = true;
      this.showSubmit = true;
      this.facade.signalRService.startOrStopTyping(this.receiverUserId, true);
    } else if (this.startTyping && !input.value && !this.editingMessageId) {
      this.startTyping = false;
      this.showSubmit = false;
      this.facade.signalRService.startOrStopTyping(this.receiverUserId, false);
    }
  }
  onEmojiSelect(event: any) {
    const selectedEmoji = event?.emoji?.native || event.native;
    this.message += selectedEmoji;
  }
  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent): void {
    const clickedInsideEmojisContainer =
      this.emojisContainer?.nativeElement.contains(event.target);
    const clickedOnEmojisButton = this.emojisButton?.nativeElement.contains(
      event.target
    );
    if (clickedOnEmojisButton) this.showEmojis = !this.showEmojis;
    if (!clickedInsideEmojisContainer && !clickedOnEmojisButton)
      this.showEmojis = false;
  }
  sendMessage() {
    if (this.showSubmit && this.message) {
      const newMessage: IMessage = {
        id: 0,
        body: this.message,
        userId: this.loggedInUserId,
        receiverId: this.receiverUserId,
        status: MessageStatus.sent,
        modifiedDate: new Date(),
        isUpdated: false,
        isDeleted: false,
      };
      this.facade.soundsService.play('sent');
      this.chatMessages.push(newMessage);
      this.facade.signalRService.sendMessage(
        this.loggedInUserId,
        this.receiverUserId,
        this.message
      );
      this.message = '';
      requestAnimationFrame(() => {
        this.scrollDown();
      });
    }
  }
  messageEnter() {
    if (!this.editingMessageId) {
      this.sendMessage();
    } else {
      this.sendUpdatedMessage();
    }
  }
  resendMessage(message: IMessage) {
    this.facade.signalRService.sendMessage(
      message.userId,
      message.receiverId,
      message.body
    );
  }
  onScroll(event: Event) {
    const element = event.target as HTMLElement;
    const distanceFromBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight;
    this.showScrollDown = distanceFromBottom > 400;
  }
  scrollToBottom() {
    this.messagesContainer.nativeElement.scrollTo({
      behavior: 'smooth',
      top: this.messagesContainer.nativeElement.scrollHeight,
    });
  }
  showConfirmDialog(messageId: number) {
    this.deletedMessageId = messageId;
    this.facade.dialogService.showConfirm();
  }
  deleteMessage() {
    if (this.deletedMessageId) {
      this.facade.signalRService.deleteMessage(this.deletedMessageId);
      this.deletedMessageId = null;
    }
  }
  editMessage(message: IMessage) {
    this.editingMessageId = message.id;
    this.message = message.body;
    this.showSubmit = false;
  }
  cancelEdit() {
    this.editingMessageId = null;
    this.message = '';
    this.showSubmit = false;
  }
  sendUpdatedMessage() {
    if (this.editingMessageId) {
      this.facade.signalRService.updateMessage(
        this.editingMessageId,
        this.message
      );
      this.cancelEdit();
    }
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.facade.signalRService.leaveChat();
  }
}
